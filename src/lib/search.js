import { CATEGORIES, CATALOG_SNAPSHOT_DATE, LICENSE_OPTIONS } from '../data/apps.js';
import { computeHealthScore, daysBetween } from './health.js';

const QUERY_FILLER_REGEX = /^(pengganti|alternatif|mirip|seperti|app|aplikasi|untuk|yang|pengganti dari|alternatif dari)\s+/i;

const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c.label]));
const STANDARD_LICENSES = new Set(LICENSE_OPTIONS);

export function normalizeQuery(raw) {
  let cleaned = String(raw || '').trim().toLowerCase();
  while (QUERY_FILLER_REGEX.test(cleaned)) {
    cleaned = cleaned.replace(QUERY_FILLER_REGEX, '').trim();
  }
  return cleaned;
}

function parseMomentumValue(momentumStr) {
  if (!momentumStr) return 0;
  const match = /([+-]?\d+)%/.exec(momentumStr);
  if (match) return Number(match[1]);
  if (momentumStr.toLowerCase().includes('stabil')) return 1;
  return -10;
}

function matchesLicense(appLicense, selectedLicense) {
  if (!selectedLicense || selectedLicense === 'all') return true;
  const norm = String(appLicense || '').replace(/-(only|or-later)$/i, '');
  if (selectedLicense === 'Lainnya') {
    return !STANDARD_LICENSES.has(norm);
  }
  return norm === selectedLicense;
}

function matchAppQuery(app, rawQuery, normalizedQuery) {
  if (!normalizedQuery && !String(rawQuery || '').trim()) {
    return { matched: true, score: 0, matchReason: null };
  }

  const rawLower = String(rawQuery || '').trim().toLowerCase();
  const q = normalizedQuery || rawLower;
  const tokens = q.split(/\s+/).filter(Boolean);
  const curatedBoost = app.curated ? 25 : 0;

  // 1. Cek alternatif aplikasi populer (prioritas tinggi bila cocok)
  for (const alt of app.alternatives || []) {
    const altLower = alt.toLowerCase();
    if (altLower === q || altLower.includes(q) || q.includes(altLower)) {
      return {
        matched: true,
        score: 120 + curatedBoost,
        matchReason: { type: 'alternative', label: `Alternatif ${alt}` },
      };
    }
  }

  // 2. Cek nama aplikasi, packageId & repository
  const nameLower = String(app.name || '').toLowerCase();
  const repoLower = String(app.repo || '').toLowerCase();
  const pkgLower = String(app.packageId || '').toLowerCase();
  if (nameLower === q) {
    return { matched: true, score: 140 + curatedBoost, matchReason: { type: 'name', label: 'Nama aplikasi cocok' } };
  }
  if (nameLower.includes(q) || repoLower.includes(q) || (pkgLower && pkgLower.includes(q))) {
    return { matched: true, score: 110 + curatedBoost, matchReason: { type: 'name', label: 'Nama / paket cocok' } };
  }

  // 3. Cek kata kunci fungsional (contoh: "kompres pdf", "catatan offline", "unduh media")
  for (const kw of app.keywords || []) {
    const kwLower = kw.toLowerCase();
    if (kwLower === q || kwLower.includes(q) || q.includes(kwLower)) {
      return {
        matched: true,
        score: 95 + curatedBoost,
        matchReason: { type: 'keyword', label: `Cocok: "${kw}"` },
      };
    }
  }

  // 4. Cek kombinasi semua token di seluruh metadata teks
  const catLabel = CATEGORY_MAP.get(app.category) || '';
  const searchableBlob = [
    app.name,
    app.repo,
    app.packageId || '',
    app.tagline,
    app.description || '',
    catLabel,
    app.summary10s?.fungsi || '',
    app.summary10s?.cocokUntuk || '',
    ...(app.alternatives || []),
    ...(app.keywords || []),
    ...(app.features || []),
  ]
    .join(' ')
    .toLowerCase();

  const allTokensHit = tokens.length > 0 && tokens.every((t) => searchableBlob.includes(t));
  if (allTokensHit) {
    const altHit = (app.alternatives || []).find((a) =>
      tokens.some((t) => a.toLowerCase().includes(t))
    );
    if (altHit) {
      return {
        matched: true,
        score: 85 + curatedBoost,
        matchReason: { type: 'alternative', label: `Alternatif ${altHit}` },
      };
    }
    const kwHit = (app.keywords || []).find((k) =>
      tokens.some((t) => k.toLowerCase().includes(t))
    );
    return {
      matched: true,
      score: 70 + curatedBoost,
      matchReason: kwHit
        ? { type: 'keyword', label: `Fungsi: ${kwHit}` }
        : { type: 'keyword', label: 'Sesuai deskripsi' },
    };
  }

  return { matched: false, score: 0, matchReason: null };
}

export function selectAppsPool(apps, state = {}) {
  const hasQuery = String(state.query || '').trim().length > 0;
  if (hasQuery || state.scope === 'all') {
    return apps;
  }
  return apps.filter((a) => a.curated !== false);
}

export function searchAndFilterApps(apps, state = {}, referenceDate = CATALOG_SNAPSHOT_DATE) {
  const {
    query = '',
    status = 'all',
    channels = [],
    category = 'all',
    license = 'all',
    sizeBucket = 'all',
    cleanPrivacyOnly = false,
    sort = 'health',
  } = state;

  const pool = selectAppsPool(apps, state);
  const normalizedQuery = normalizeQuery(query);
  const results = [];

  for (const app of pool) {
    if (status && status !== 'all' && app.status !== status) continue;
    if (category && category !== 'all' && app.category !== category) continue;
    if (!matchesLicense(app.license, license)) continue;

    if (cleanPrivacyOnly && Array.isArray(app.antiFeatures) && app.antiFeatures.length > 0) {
      continue;
    }

    if (Array.isArray(channels) && channels.length > 0) {
      const hasApkDirect = channels.includes('apkDirect');
      const hasFdroid = channels.includes('fdroid');
      const hasIzzy = channels.includes('izzy');
      if (hasApkDirect && !app.apkDirect) continue;
      if (hasFdroid && !app.fdroidUrl) continue;
      if (hasIzzy && !app.izzyUrl) continue;
    }

    if (sizeBucket && sizeBucket !== 'all') {
      if (sizeBucket === 'lt10' && !(app.apkSizeMb < 10)) continue;
      if (sizeBucket === '10to30' && !(app.apkSizeMb >= 10 && app.apkSizeMb <= 30)) continue;
      if (sizeBucket === 'gt30' && !(app.apkSizeMb > 30)) continue;
    }

    const qMatch = matchAppQuery(app, query, normalizedQuery);
    if (!qMatch.matched) continue;

    results.push({
      ...app,
      _searchScore: qMatch.score,
      matchReason: qMatch.matchReason,
      healthScore: computeHealthScore(app, referenceDate),
    });
  }

  const statusOrder = { aktif: 0, jarang: 1, arsip: 2 };

  results.sort((a, b) => {
    if (normalizedQuery && a._searchScore !== b._searchScore) {
      const statusDiff = statusOrder[a.status] - statusOrder[b.status];
      if (sort === 'health' && statusDiff !== 0) return statusDiff;
      return b._searchScore - a._searchScore;
    }

    switch (sort) {
      case 'newest': {
        const ageDiff =
          daysBetween(a.latestReleaseDate, referenceDate) -
          daysBetween(b.latestReleaseDate, referenceDate);
        if (ageDiff !== 0) return ageDiff;
        return b.healthScore - a.healthScore;
      }
      case 'smallest': {
        if (a.apkSizeMb !== b.apkSizeMb) return a.apkSizeMb - b.apkSizeMb;
        return statusOrder[a.status] - statusOrder[b.status];
      }
      case 'momentum': {
        const momDiff = parseMomentumValue(b.recentMomentum) - parseMomentumValue(a.recentMomentum);
        if (momDiff !== 0) return momDiff;
        return b.healthScore - a.healthScore;
      }
      case 'name':
        return a.name.localeCompare(b.name, 'id');
      case 'health':
      default: {
        const sDiff = statusOrder[a.status] - statusOrder[b.status];
        if (sDiff !== 0) return sDiff;
        if (Boolean(b.curated) !== Boolean(a.curated)) return b.curated ? 1 : -1;
        if (b.healthScore !== a.healthScore) return b.healthScore - a.healthScore;
        const ageDiff =
          daysBetween(a.latestReleaseDate, referenceDate) -
          daysBetween(b.latestReleaseDate, referenceDate);
        if (ageDiff !== 0) return ageDiff;
        return a.name.localeCompare(b.name, 'id');
      }
    }
  });

  return results;
}

export function paginateResults(items, page = 1, pageSize = 24) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(totalPages, Math.max(1, Number(page) || 1));
  const start = (safePage - 1) * pageSize;
  const end = start + pageSize;
  return {
    items: items.slice(start, end),
    page: safePage,
    pageSize,
    totalItems,
    totalPages,
  };
}

export function computeCatalogStats(apps) {
  let aktif = 0;
  let jarang = 0;
  let arsip = 0;
  let apkDirect = 0;
  for (const app of apps) {
    if (app.status === 'aktif') aktif += 1;
    else if (app.status === 'jarang') jarang += 1;
    else if (app.status === 'arsip') arsip += 1;
    if (app.apkDirect) apkDirect += 1;
  }
  return {
    total: apps.length,
    aktif,
    jarang,
    arsip,
    apkDirect,
  };
}

export function computeFilterCounts(apps) {
  const status = { all: apps.length, aktif: 0, jarang: 0, arsip: 0 };
  const channels = { apkDirect: 0, fdroid: 0, izzy: 0 };
  const categories = { all: apps.length };
  const licenses = { all: apps.length, Lainnya: 0 };
  const sizes = { all: apps.length, lt10: 0, '10to30': 0, gt30: 0 };
  let cleanPrivacy = 0;

  for (const app of apps) {
    if (status[app.status] !== undefined) status[app.status] += 1;
    if (app.apkDirect) channels.apkDirect += 1;
    if (app.fdroidUrl) channels.fdroid += 1;
    if (app.izzyUrl) channels.izzy += 1;
    categories[app.category] = (categories[app.category] || 0) + 1;

    const normLic = String(app.license || '').replace(/-(only|or-later)$/i, '');
    if (STANDARD_LICENSES.has(normLic)) {
      licenses[normLic] = (licenses[normLic] || 0) + 1;
    } else {
      licenses.Lainnya += 1;
    }

    if (app.apkSizeMb < 10) sizes.lt10 += 1;
    else if (app.apkSizeMb <= 30) sizes['10to30'] += 1;
    else sizes.gt30 += 1;

    if (!Array.isArray(app.antiFeatures) || app.antiFeatures.length === 0) {
      cleanPrivacy += 1;
    }
  }

  return { status, channels, categories, licenses, sizes, cleanPrivacy };
}
