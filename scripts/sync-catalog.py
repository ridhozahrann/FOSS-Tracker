#!/usr/bin/env python3
"""
FOSS Tracker Catalog Synchronizer & Icon Optimizer
- Pulls live F-Droid & IzzyOnDroid index-v2.json feeds
- Enriches curated Indonesian apps (public/data/curated-live.json)
- Generates lightweight 80x80 WebP icons for curated apps (public/icons/*.webp)
- Screens & builds top 1,000 active wide-index apps (public/data/wide-index.json)
"""

from __future__ import annotations

import datetime as dt
import html
import io
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DATA_DIR = ROOT / "public" / "data"
PUBLIC_ICONS_DIR = ROOT / "public" / "icons"

FDROID_INDEX_URL = "https://f-droid.org/repo/index-v2.json"
FDROID_BASE = "https://f-droid.org/repo"
FDROID_WEB_BASE = "https://f-droid.org/packages/"

IZZY_INDEX_URL = "https://apt.izzysoft.de/fdroid/repo/index-v2.json"
IZZY_BASE = "https://apt.izzysoft.de/fdroid/repo"
IZZY_WEB_BASE = "https://apt.izzysoft.de/fdroid/index/apk/"

# Known packageId aliases of curated apps so they don't appear twice
EXCLUDED_WIDE_ALIASES = {
    "dev.imranr.obtainium.fdroid",
    "com.kunzisoft.keepass.free",
}

EXCLUDED_CATEGORIES = {"Xposed", "Games"}

USER_AGENT = "FOSS-Tracker-Sync/1.0 (+https://github.com/ridhozahrann/FOSS-Tracker)"


def fetch_json(url: str, timeout: int = 60) -> dict[str, Any]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def pick_locale(obj: Any) -> Any:
    if not isinstance(obj, dict):
        return obj
    for key in ("en-US", "en", "en-GB", "id", "id-ID"):
        if key in obj and obj[key]:
            return obj[key]
    for v in obj.values():
        if v:
            return v
    return None


def strip_html_text(raw: str, max_len: int = 340) -> str:
    if not raw:
        return ""
    text = re.sub(r"<br\s*/?>", " ", raw, flags=re.I)
    text = re.sub(r"</p>|</li>", " ", text, flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) > max_len:
        text = text[: max_len - 1].rsplit(" ", 1)[0] + "…"
    return text


def ms_to_iso_date(ms_val: Any) -> str | None:
    if not isinstance(ms_val, (int, float)) or ms_val <= 0:
        return None
    # Clamp future clock skew or invalid timestamps cleanly
    return dt.datetime.fromtimestamp(ms_val / 1000.0, tz=dt.timezone.utc).strftime("%Y-%m-%d")


def normalize_license(raw_lic: str | None) -> str:
    if not raw_lic:
        return "Lainnya"
    lic = raw_lic.strip()
    lic = re.sub(r"-(only|or-later)$", "", lic)
    known = {
        "GPL-3.0": "GPL-3.0",
        "GPL-2.0": "GPL-2.0",
        "Apache-2.0": "Apache-2.0",
        "MIT": "MIT",
        "MPL-2.0": "MPL-2.0",
        "AGPL-3.0": "AGPL-3.0",
        "LGPL-3.0": "LGPL-3.0",
        "BSD-3-Clause": "BSD-3-Clause",
        "BSD-2-Clause": "BSD-2-Clause",
        "ISC": "MIT",
        "Unlicense": "MIT",
    }
    return known.get(lic, lic if len(lic) <= 22 else "Lainnya")


def map_category(cats: list[str]) -> str:
    cat_set = {c.strip() for c in (cats or [])}
    if cat_set & {"Security", "Connectivity", "Phone & SMS"}:
        return "privasi-keamanan"
    if cat_set & {"Multimedia", "Graphics"}:
        return "media"
    if cat_set & {"Office", "Time", "Money", "Writing"}:
        return "produktivitas"
    if cat_set & {"Science & Education", "Reading", "Religion"}:
        return "pendidikan-catatan"
    if cat_set & {"Theming"}:
        return "kustomisasi"
    return "utilitas"


def extract_repo_slug(source_url: str | None) -> str:
    if not source_url:
        return ""
    m = re.match(r"https?://(?:www\.)?(?:github\.com|gitlab\.com|codeberg\.org|invent\.kde\.org|code\.videolan\.org)/([^/]+/[^/]+)", source_url.strip(), re.I)
    if m:
        return m.group(1).rstrip("/").removesuffix(".git")
    return re.sub(r"^https?://", "", source_url.strip()).rstrip("/")[:64]


def parse_index_packages(raw_index: dict[str, Any], repo_base: str, source_tag: str) -> dict[str, dict[str, Any]]:
    parsed: dict[str, dict[str, Any]] = {}
    for pkg_id, entry in (raw_index.get("packages") or {}).items():
        meta = entry.get("metadata") or {}
        versions = entry.get("versions") or {}
        if not versions:
            continue

        # Choose latest version by versionCode, breaking ties by added timestamp
        best_ver = max(
            versions.values(),
            key=lambda v: (
                int((v.get("manifest") or {}).get("versionCode") or 0),
                int(v.get("added") or 0),
            ),
        )
        manifest = best_ver.get("manifest") or {}
        file_info = best_ver.get("file") or {}
        uses_sdk = manifest.get("usesSdk") or {}

        icon_obj = pick_locale(meta.get("icon"))
        icon_url = None
        if isinstance(icon_obj, dict) and icon_obj.get("name"):
            icon_url = f"{repo_base}{icon_obj['name']}"

        shots_raw = (meta.get("screenshots") or {}).get("phone")
        shots_list = pick_locale(shots_raw) or []
        screenshots = []
        if isinstance(shots_list, list):
            for s in shots_list[:3]:
                if isinstance(s, dict) and s.get("name"):
                    screenshots.append(f"{repo_base}{s['name']}")

        name_val = pick_locale(meta.get("name")) or pkg_id
        summary_val = pick_locale(meta.get("summary")) or ""
        desc_val = pick_locale(meta.get("description")) or ""
        anti_raw = best_ver.get("antiFeatures") or {}
        anti_features = sorted(list(anti_raw.keys())) if isinstance(anti_raw, dict) else []

        apk_name = file_info.get("name")
        apk_size = int(file_info.get("size") or 0)
        release_date = ms_to_iso_date(best_ver.get("added")) or ms_to_iso_date(meta.get("lastUpdated"))

        parsed[pkg_id] = {
            "packageId": pkg_id,
            "name": str(name_val).strip(),
            "summary": strip_html_text(str(summary_val), 150),
            "description": strip_html_text(str(desc_val), 180),
            "sourceCode": str(meta.get("sourceCode") or "").strip(),
            "categories": list(meta.get("categories") or []),
            "licenseRaw": str(meta.get("license") or ""),
            "versionName": str(manifest.get("versionName") or ""),
            "versionCode": int(manifest.get("versionCode") or 0),
            "releaseDate": release_date,
            "apkSizeMb": round(apk_size / (1024 * 1024), 1) if apk_size else 0.0,
            "apkDownloadUrl": f"{repo_base}{apk_name}" if apk_name else None,
            "apkSha256": file_info.get("sha256"),
            "minSdk": uses_sdk.get("minSdkVersion"),
            "targetSdk": uses_sdk.get("targetSdkVersion"),
            "antiFeatures": anti_features,
            "iconUrl": icon_url,
            "screenshots": screenshots,
            "fdroidUrl": f"{FDROID_WEB_BASE}{pkg_id}/" if source_tag == "fdroid" else None,
            "izzyUrl": f"{IZZY_WEB_BASE}{pkg_id}" if source_tag == "izzy" else None,
            "inFdroid": source_tag == "fdroid",
            "inIzzy": source_tag == "izzy",
        }
    return parsed


def merge_feeds(fdroid_map: dict[str, dict[str, Any]], izzy_map: dict[str, dict[str, Any]]) -> dict[str, dict[str, Any]]:
    merged: dict[str, dict[str, Any]] = {}
    all_ids = set(fdroid_map.keys()) | set(izzy_map.keys())
    for pid in all_ids:
        f_item = fdroid_map.get(pid)
        i_item = izzy_map.get(pid)
        if f_item and not i_item:
            merged[pid] = f_item
            continue
        if i_item and not f_item:
            merged[pid] = i_item
            continue

        assert f_item and i_item
        # Prefer newer release, or F-Droid on equal versionCode
        primary, secondary = (
            (i_item, f_item)
            if (i_item["versionCode"], i_item["releaseDate"] or "") > (f_item["versionCode"], f_item["releaseDate"] or "")
            else (f_item, i_item)
        )
        combined = dict(primary)
        combined["fdroidUrl"] = f_item["fdroidUrl"]
        combined["izzyUrl"] = i_item["izzyUrl"]
        combined["inFdroid"] = True
        combined["inIzzy"] = True
        if not combined["iconUrl"]:
            combined["iconUrl"] = secondary["iconUrl"]
        if not combined["screenshots"]:
            combined["screenshots"] = secondary["screenshots"]
        if not combined["summary"]:
            combined["summary"] = secondary["summary"]
        if not combined["description"]:
            combined["description"] = secondary["description"]
        merged[pid] = combined
    return merged


def load_curated_manifest() -> list[dict[str, Any]]:
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        "import { APPS } from './src/data/apps.js'; console.log(JSON.stringify(APPS.map(a => ({ slug: a.slug, packageId: a.packageId, iconUrl: a.iconUrl, status: a.status }))));",
    ]
    out = subprocess.check_output(cmd, cwd=ROOT, text=True)
    return json.loads(out)


def optimize_icon_to_webp(slug: str, candidate_urls: list[str]) -> str | None:
    PUBLIC_ICONS_DIR.mkdir(parents=True, exist_ok=True)
    dest = PUBLIC_ICONS_DIR / f"{slug}.webp"
    for url in candidate_urls:
        if not url:
            continue
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=15) as resp:
                ct = (resp.headers.get("Content-Type") or "").lower()
                raw = resp.read()
                if "svg" in ct or url.lower().endswith(".svg") or raw.lstrip().startswith(b"<"):
                    continue
                img = Image.open(io.BytesIO(raw)).convert("RGBA")
                img.thumbnail((80, 80), Image.Resampling.LANCZOS)
                # Center on transparent 80x80 if non-square, otherwise exact 80x80
                if img.size != (80, 80):
                    canvas = Image.new("RGBA", (80, 80), (0, 0, 0, 0))
                    offset = ((80 - img.width) // 2, (80 - img.height) // 2)
                    canvas.paste(img, offset)
                    img = canvas
                img.save(dest, format="WEBP", quality=84, method=6)
                return f"./icons/{slug}.webp"
        except Exception:
            continue
    return None


def main() -> int:
    PUBLIC_DATA_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_ICONS_DIR.mkdir(parents=True, exist_ok=True)

    print("1/4 Loading curated app manifest...")
    curated_manifest = load_curated_manifest()
    curated_pids = {item["packageId"] for item in curated_manifest if item.get("packageId")}

    print("2/4 Fetching official F-Droid & IzzyOnDroid index-v2.json feeds...")
    fdroid_raw = fetch_json(FDROID_INDEX_URL, timeout=60)
    izzy_raw = fetch_json(IZZY_INDEX_URL, timeout=45)

    fdroid_pkgs = parse_index_packages(fdroid_raw, FDROID_BASE, "fdroid")
    izzy_pkgs = parse_index_packages(izzy_raw, IZZY_BASE, "izzy")
    merged = merge_feeds(fdroid_pkgs, izzy_pkgs)
    print(f"    Merged packages: {len(merged)} (F-Droid: {len(fdroid_pkgs)}, IzzyOnDroid: {len(izzy_pkgs)})")

    today = dt.datetime.now(tz=dt.timezone.utc).date()

    print("3/4 Optimizing 80x80 WebP icons & enriching curated metadata...")
    curated_live: dict[str, Any] = {}

    def process_curated_item(c_item: dict[str, Any]) -> tuple[str, dict[str, Any]]:
        slug = c_item["slug"]
        pid = c_item.get("packageId")
        live = merged.get(pid) if pid else None

        icon_candidates = []
        if c_item.get("iconUrl"):
            icon_candidates.append(c_item["iconUrl"])
        if live and live.get("iconUrl"):
            icon_candidates.append(live["iconUrl"])

        local_icon = optimize_icon_to_webp(slug, icon_candidates)

        payload: dict[str, Any] = {}
        if local_icon:
            payload["localIconPath"] = local_icon
        if live:
            if live.get("versionName"):
                payload["latestVersion"] = live["versionName"]
            if live.get("releaseDate"):
                payload["latestReleaseDate"] = live["releaseDate"]
            if live.get("apkSizeMb"):
                payload["apkSizeMb"] = live["apkSizeMb"]
            if live.get("apkDownloadUrl"):
                payload["apkDownloadUrl"] = live["apkDownloadUrl"]
            if live.get("apkSha256"):
                payload["apkSha256"] = live["apkSha256"]
            if live.get("minSdk"):
                payload["minSdk"] = live["minSdk"]
            if live.get("targetSdk"):
                payload["targetSdk"] = live["targetSdk"]
            payload["antiFeatures"] = live.get("antiFeatures") or []
            if live.get("fdroidUrl"):
                payload["fdroidUrl"] = live["fdroidUrl"]
            if live.get("izzyUrl"):
                payload["izzyUrl"] = live["izzyUrl"]
        return slug, payload

    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(process_curated_item, item) for item in curated_manifest]
        for fut in as_completed(futures):
            slug, payload = fut.result()
            curated_live[slug] = payload

    webp_count = sum(1 for v in curated_live.values() if v.get("localIconPath"))
    print(f"    Generated {webp_count}/{len(curated_manifest)} local 80x80 WebP icons.")

    print("4/4 Screening top 1,000 wide-index FOSS Android apps...")
    candidates: list[tuple[int, dict[str, Any]]] = []
    for pid, pkg in merged.items():
        if pid in curated_pids or pid in EXCLUDED_WIDE_ALIASES:
            continue
        if not pkg["name"] or not pkg["summary"] or not pkg["sourceCode"] or not pkg["apkDownloadUrl"] or not pkg["iconUrl"] or not pkg["releaseDate"]:
            continue
        if set(pkg["categories"]) & EXCLUDED_CATEGORIES:
            continue

        try:
            rel_dt = dt.date.fromisoformat(pkg["releaseDate"])
            age_days = max(0, (today - rel_dt).days)
        except ValueError:
            continue

        # Keep only apps updated within last ~36 months (screened freshness)
        if age_days > 1095:
            continue

        if age_days <= 180:
            status = "aktif"
        elif age_days <= 540:
            status = "jarang"
        else:
            status = "arsip"

        # Quality & usefulness score for selecting top 1,000
        score = 0
        if status == "aktif":
            score += 45
        elif status == "jarang":
            score += 18
        if age_days <= 60:
            score += 15
        if pkg["screenshots"]:
            score += 14
        if not pkg["antiFeatures"]:
            score += 12
        if pkg["inFdroid"]:
            score += 8
        if (pkg["targetSdk"] or 0) >= 33:
            score += 8
        if "github.com" in pkg["sourceCode"].lower() or "gitlab" in pkg["sourceCode"].lower() or "codeberg" in pkg["sourceCode"].lower():
            score += 6

        compact_entry = {
            "slug": f"pkg-{pid}",
            "packageId": pid,
            "name": pkg["name"],
            "repo": extract_repo_slug(pkg["sourceCode"]),
            "sourceUrl": pkg["sourceCode"],
            "curated": False,
            "category": map_category(pkg["categories"]),
            "status": status,
            "license": normalize_license(pkg["licenseRaw"]),
            "apkSizeMb": pkg["apkSizeMb"],
            "apkDirect": True,
            "apkDownloadUrl": pkg["apkDownloadUrl"],
            "apkSha256": pkg["apkSha256"],
            "minSdk": pkg["minSdk"],
            "targetSdk": pkg["targetSdk"],
            "antiFeatures": pkg["antiFeatures"],
            "fdroidUrl": pkg["fdroidUrl"],
            "izzyUrl": pkg["izzyUrl"],
            "latestVersion": pkg["versionName"],
            "latestReleaseDate": pkg["releaseDate"],
            "tagline": pkg["summary"],
            "description": pkg["description"],
            "iconUrl": pkg["iconUrl"],
            "screenshots": (pkg["screenshots"] or [])[:2],
            "dataSource": (
                "F-Droid + IzzyOnDroid Index"
                if pkg["inFdroid"] and pkg["inIzzy"]
                else ("F-Droid Official Index" if pkg["inFdroid"] else "IzzyOnDroid Index")
            ),
        }
        candidates.append((score, compact_entry))

    candidates.sort(key=lambda pair: (-pair[0], pair[1]["latestReleaseDate"] or "", pair[1]["name"].lower()))
    wide_apps = [item for _, item in candidates[:1000]]

    (PUBLIC_DATA_DIR / "curated-live.json").write_text(
        json.dumps(curated_live, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    (PUBLIC_DATA_DIR / "wide-index.json").write_text(
        json.dumps(wide_apps, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    sync_meta = {
        "syncedAt": today.isoformat(),
        "curatedCount": len(curated_manifest),
        "wideCount": len(wide_apps),
        "totalCount": len(curated_manifest) + len(wide_apps),
        "sources": ["F-Droid", "IzzyOnDroid", "GitHub"],
    }
    (PUBLIC_DATA_DIR / "sync-meta.json").write_text(
        json.dumps(sync_meta, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    wide_kb = (PUBLIC_DATA_DIR / "wide-index.json").stat().st_size / 1024
    print(f"Done! Wrote {len(wide_apps)} wide-index apps ({wide_kb:.1f} KB raw).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
