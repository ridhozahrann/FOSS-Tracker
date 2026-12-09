const KEYS = {
  saved: 'foss_tracker_saved',
  theme: 'foss_tracker_theme',
  submissions: 'foss_tracker_submissions',
  reports: 'foss_tracker_reports',
  liveCache: 'foss_tracker_live_cache',
};

function safeReadJson(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan kuota penyimpanan penuh atau mode privat
  }
}

export function getSavedSlugs() {
  const list = safeReadJson(KEYS.saved, []);
  return Array.isArray(list) ? list : [];
}

export function setSavedSlugs(slugs) {
  const unique = Array.from(new Set(slugs.filter(Boolean)));
  safeWriteJson(KEYS.saved, unique);
  return unique;
}

export function toggleSavedSlug(slug) {
  const current = getSavedSlugs();
  const exists = current.includes(slug);
  const next = exists ? current.filter((s) => s !== slug) : [...current, slug];
  return { saved: !exists, slugs: setSavedSlugs(next) };
}

export function addManySavedSlugs(newSlugs) {
  const current = getSavedSlugs();
  return setSavedSlugs([...current, ...newSlugs]);
}

export function getThemePreference() {
  try {
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
    }
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
    }
  } catch {
    // ignore
  }
  return 'light';
}

export function setThemePreference(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(KEYS.theme, next);
    }
  } catch {
    // ignore
  }
  return next;
}

export function getSubmissionsLog() {
  const items = safeReadJson(KEYS.submissions, []);
  return Array.isArray(items) ? items : [];
}

export function addSubmissionLog(entry) {
  const current = getSubmissionsLog();
  const record = {
    id: `sub-${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10),
    ...entry,
  };
  const next = [record, ...current];
  safeWriteJson(KEYS.submissions, next);
  return record;
}

export function getIssueReportsLog() {
  const items = safeReadJson(KEYS.reports, []);
  return Array.isArray(items) ? items : [];
}

export function addIssueReportLog(entry) {
  const current = getIssueReportsLog();
  const record = {
    id: `rep-${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10),
    ...entry,
  };
  const next = [record, ...current];
  safeWriteJson(KEYS.reports, next);
  return record;
}

export function getLiveMetaCache(repo) {
  const cache = safeReadJson(KEYS.liveCache, {});
  return cache[repo] || null;
}

export function setLiveMetaCache(repo, payload) {
  const cache = safeReadJson(KEYS.liveCache, {});
  cache[repo] = { ...payload, cachedAt: new Date().toISOString() };
  safeWriteJson(KEYS.liveCache, cache);
  return cache[repo];
}
