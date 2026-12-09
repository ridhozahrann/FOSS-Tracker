import { APPS, CATALOG_SNAPSHOT_DATE } from '../data/apps.js';

const SDK_NAMES = {
  16: 'Android 4.1',
  17: 'Android 4.2',
  18: 'Android 4.3',
  19: 'Android 4.4',
  21: 'Android 5.0',
  22: 'Android 5.1',
  23: 'Android 6.0',
  24: 'Android 7.0',
  25: 'Android 7.1',
  26: 'Android 8.0',
  27: 'Android 8.1',
  28: 'Android 9',
  29: 'Android 10',
  30: 'Android 11',
  31: 'Android 12',
  32: 'Android 12L',
  33: 'Android 13',
  34: 'Android 14',
  35: 'Android 15',
  36: 'Android 16',
  37: 'Android 16+',
};

const ANTI_FEATURE_MAP = {
  NonFreeNet: {
    label: 'Layanan Jaringan Eksternal',
    detail: 'Terhubung ke layanan daring atau API pihak ketiga (seperti YouTube, server API eksternal, atau peta daring).',
  },
  NonFreeDep: {
    label: 'Dependensi Non-Bebas',
    detail: 'Memuat komponen pustaka biner yang tidak sepenuhnya berlisensi bebas.',
  },
  NonFreeAdd: {
    label: 'Pengaya Non-Bebas',
    detail: 'Menyarankan atau mendukung pemasangan pengaya tambahan yang tidak sepenuhnya bebas.',
  },
  NonFreeAssets: {
    label: 'Aset Media Terbatas',
    detail: 'Sebagian aset gambar/audio memiliki batasan lisensi distribusi.',
  },
  UpstreamNonFree: {
    label: 'Kode Hulu Tidak Sepenuhnya Bebas',
    detail: 'Sebagian dependensi hulu proyek memiliki komponen berlisensi tertutup.',
  },
  Tracking: {
    label: 'Telemetri / Pelacakan',
    detail: 'Aplikasi melaporkan sebagian statistik pemakaian atau crash ke server pengembang.',
  },
  Ads: {
    label: 'Menampilkan Iklan',
    detail: 'Menampilkan iklan atau promosi di dalam antarmuka aplikasi.',
  },
  KnownVuln: {
    label: 'Celah Keamanan Tercatat',
    detail: 'Versi ini tercatat memiliki kerentanan keamanan yang belum ditambal.',
  },
  NoSourceSince: {
    label: 'Kode Terbaru Belum Dirilis',
    detail: 'Kode sumber versi terbaru belum dipublikasikan penuh oleh pengembang.',
  },
  DisabledAlgorithm: {
    label: 'Fitur Dikurangi',
    detail: 'Sebagian modul berhak paten dinonaktifkan dari build ini.',
  },
  TetheredNet: {
    label: 'Bergantung Layanan Pusat',
    detail: 'Bergantung pada satu server atau layanan pusat milik pengembang.',
  },
  NSFW: {
    label: 'Konten Dewasa (18+)',
    detail: 'Aplikasi atau kontennya ditujukan khusus pengguna dewasa.',
  },
};

export function formatAndroidSdk(apiLevel) {
  if (apiLevel === null || apiLevel === undefined) return '—';
  const num = Number(apiLevel);
  if (Number.isNaN(num)) return String(apiLevel);
  return SDK_NAMES[num] || `API ${num}`;
}

export function getAntiFeatureMeta(key) {
  return (
    ANTI_FEATURE_MAP[key] || {
      label: key,
      detail: 'Tercatat sebagai Anti-Feature pada indeks F-Droid / IzzyOnDroid.',
    }
  );
}

let curatedApps = APPS.map((a) => ({ ...a, curated: true }));
let wideApps = [];
let syncMeta = {
  syncedAt: CATALOG_SNAPSHOT_DATE,
  curatedCount: APPS.length,
  wideCount: 0,
  totalCount: APPS.length,
  sources: ['Kurasi Manual'],
};
let hydrationPromise = null;
let wideLoaded = false;

export function getCuratedApps() {
  return curatedApps;
}

export function getWideApps() {
  return wideApps;
}

export function getAllApps() {
  return [...curatedApps, ...wideApps];
}

export function getAppBySlug(slug) {
  return curatedApps.find((a) => a.slug === slug) || wideApps.find((a) => a.slug === slug) || null;
}

export function getSyncMeta() {
  return syncMeta;
}

export function getReferenceDate() {
  return syncMeta?.syncedAt || CATALOG_SNAPSHOT_DATE;
}

export function hasWideLoaded() {
  return wideLoaded;
}

function mergeCuratedLive(liveMap) {
  if (!liveMap || typeof liveMap !== 'object') return;
  curatedApps = APPS.map((base) => {
    const live = liveMap[base.slug];
    if (!live) return { ...base, curated: true };

    const isArchived = base.status === 'arsip';
    return {
      ...base,
      curated: true,
      iconUrl: live.localIconPath || base.iconUrl,
      fallbackIconUrl: base.iconUrl,
      latestVersion: isArchived ? base.latestVersion : live.latestVersion || base.latestVersion,
      latestReleaseDate: isArchived ? base.latestReleaseDate : live.latestReleaseDate || base.latestReleaseDate,
      apkSizeMb: isArchived ? base.apkSizeMb : live.apkSizeMb || base.apkSizeMb,
      apkDownloadUrl: isArchived ? base.apkDownloadUrl : live.apkDownloadUrl || base.apkDownloadUrl,
      apkSha256: live.apkSha256 || base.apkSha256 || null,
      minSdk: live.minSdk ?? base.minSdk ?? null,
      targetSdk: live.targetSdk ?? base.targetSdk ?? null,
      antiFeatures: Array.isArray(live.antiFeatures) ? live.antiFeatures : base.antiFeatures || [],
      fdroidUrl: live.fdroidUrl || base.fdroidUrl || null,
      izzyUrl: live.izzyUrl || base.izzyUrl || null,
    };
  });
}

async function safeFetchJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function hydrateCatalog(onUpdate) {
  if (hydrationPromise) return hydrationPromise;
  if (typeof fetch !== 'function') return Promise.resolve();

  hydrationPromise = (async () => {
    try {
      const [metaRes, liveRes] = await Promise.allSettled([
        safeFetchJson('./data/sync-meta.json'),
        safeFetchJson('./data/curated-live.json'),
      ]);

      if (metaRes.status === 'fulfilled' && metaRes.value) {
        syncMeta = metaRes.value;
      }
      if (liveRes.status === 'fulfilled' && liveRes.value) {
        mergeCuratedLive(liveRes.value);
      }
      if (typeof onUpdate === 'function') onUpdate('curated');

      const wideData = await safeFetchJson('./data/wide-index.json');
      if (Array.isArray(wideData)) {
        wideApps = wideData.map((item) => ({ ...item, curated: false }));
        wideLoaded = true;
        if (typeof onUpdate === 'function') onUpdate('wide');
      }
    } catch {
      wideLoaded = true;
    }
  })();

  return hydrationPromise;
}
