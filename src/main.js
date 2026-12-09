import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';

import { APPS, CATALOG_SNAPSHOT_DATE } from './data/apps.js';
import { CURATED_COLLECTIONS } from './data/collections.js';
import { copyTextToClipboard, escapeHtml, triggerJsonDownload } from './lib/dom.js';
import { fetchLiveRepoMetadata, validateRepositorySubmission } from './lib/github.js';
import { formatIsoDateId } from './lib/health.js';
import {
  buildMarkdownList,
  buildObtainiumBulkExport,
  buildPlainUrlList,
  getRepoUrl,
} from './lib/obtainium.js';
import {
  addIssueReportLog,
  addManySavedSlugs,
  addSubmissionLog,
  getIssueReportsLog,
  getLiveMetaCache,
  getSavedSlugs,
  getSubmissionsLog,
  getThemePreference,
  setLiveMetaCache,
  setSavedSlugs,
  setThemePreference,
  toggleSavedSlug,
} from './lib/storage.js';
import { renderHeader } from './components/header.js';
import { renderSavedDrawer } from './components/savedDrawer.js';
import { renderToastContainer, showToast } from './components/toast.js';
import { renderDirectoryView } from './views/directoryView.js';
import { renderDetailView } from './views/detailView.js';
import {
  renderCollectionDetailView,
  renderCollectionsIndexView,
} from './views/collectionsView.js';
import { renderSubmitView } from './views/submitView.js';

const APP_MAP = new Map(APPS.map((a) => [a.slug, a]));

const appState = {
  theme: getThemePreference(),
  savedSlugs: getSavedSlugs(),
  drawerOpen: false,
  directory: {
    query: '',
    status: 'all',
    channels: [],
    category: 'all',
    license: 'all',
    sizeBucket: 'all',
    sort: 'health',
    viewMode: 'ledger',
    mobileFiltersOpen: false,
  },
  detail: {
    slug: null,
    lightboxUrl: null,
    obtainiumMode: 'url',
    reportOpen: false,
    liveLoading: false,
    liveError: null,
  },
  submit: {
    repoInput: '',
    category: 'utilitas',
    alternatives: '',
    summary: '',
    notes: '',
    validating: false,
    validation: null,
  },
};

function parseRoute() {
  const rawHash = window.location.hash || '#/';
  const path = rawHash.replace(/^#/, '') || '/';
  const clean = path.startsWith('/') ? path : `/${path}`;
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) {
    return { name: 'directory', params: {} };
  }
  if (parts[0] === 'app' && parts[1]) {
    return { name: 'detail', params: { slug: decodeURIComponent(parts[1]) } };
  }
  if (parts[0] === 'koleksi' && parts[1]) {
    return { name: 'collection-detail', params: { slug: decodeURIComponent(parts[1]) } };
  }
  if (parts[0] === 'koleksi') {
    return { name: 'collections', params: {} };
  }
  if (parts[0] === 'ajukan') {
    return { name: 'submit', params: {} };
  }
  return { name: 'directory', params: {} };
}

function updateSeoMetadata(route) {
  const metaDesc = document.querySelector('meta[name="description"]');
  let title = 'FOSS Tracker — Direktori & Pemantau Kesehatan Aplikasi Android Open-Source';
  let desc =
    'Temukan aplikasi Android open-source yang relevan, jelas ketersediaan rilis APK-nya, dan masih aktif dirawat.';

  if (route.name === 'detail') {
    const app = APP_MAP.get(route.params.slug);
    if (app) {
      title = `${app.name} (${app.latestVersion}) — Kesehatan & Unduh APK | FOSS Tracker`;
      desc = `${app.tagline} Status: ${app.status}, ukuran APK ~${app.apkSizeMb} MB, lisensi ${app.license}.`;
    }
  } else if (route.name === 'collections') {
    title = 'Koleksi Kurasi Tematik — FOSS Tracker';
    desc = 'Daftar aplikasi Android open-source pilihan sesuai kebutuhan nyata lengkap dengan ekspor Obtainium.';
  } else if (route.name === 'collection-detail') {
    const col = CURATED_COLLECTIONS.find((c) => c.slug === route.params.slug);
    if (col) {
      title = `${col.title} — Koleksi Kurasi | FOSS Tracker`;
      desc = col.subtitle;
    }
  } else if (route.name === 'submit') {
    title = 'Ajukan Repository & Koreksi Data — FOSS Tracker';
    desc = 'Ajukan aplikasi Android open-source baru dengan validasi otomatis untuk menyaring library/SDK.';
  }

  document.title = title;
  if (metaDesc) metaDesc.setAttribute('content', desc);
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <strong>FOSS Tracker</strong> — Direktori independen aplikasi Android <em>open-source</em>.
          Bebas pelacak, bebas iklan, dan bebas bias skor popularitas lama.
        </div>
        <div class="mono" style="font-size:12px;">
          Snapshot kurasi: ${escapeHtml(formatIsoDateId(CATALOG_SNAPSHOT_DATE))} · Metadata GitHub API + Kurasi Manual
        </div>
      </div>
    </footer>
  `;
}

function render({ preserveSearchFocus = false } = {}) {
  const root = document.getElementById('app');
  if (!root) return;

  const activeEl = document.activeElement;
  const wasSearchFocused = preserveSearchFocus && activeEl && activeEl.id === 'search-input';
  const selStart = wasSearchFocused ? activeEl.selectionStart : null;
  const selEnd = wasSearchFocused ? activeEl.selectionEnd : null;

  const route = parseRoute();
  updateSeoMetadata(route);

  if (route.name === 'detail' && appState.detail.slug !== route.params.slug) {
    appState.detail.slug = route.params.slug;
    appState.detail.lightboxUrl = null;
    appState.detail.reportOpen = false;
    appState.detail.liveLoading = false;
    appState.detail.liveError = null;
  }

  let mainHtml = '';
  let navKey = 'directory';

  if (route.name === 'detail') {
    navKey = 'directory';
    const app = APP_MAP.get(route.params.slug);
    const liveMeta = app ? getLiveMetaCache(app.repo) : null;
    mainHtml = renderDetailView(route.params.slug, appState.detail, appState.savedSlugs, liveMeta);
  } else if (route.name === 'collections') {
    navKey = 'collections';
    mainHtml = renderCollectionsIndexView();
  } else if (route.name === 'collection-detail') {
    navKey = 'collections';
    mainHtml = renderCollectionDetailView(route.params.slug, appState.savedSlugs);
  } else if (route.name === 'submit') {
    navKey = 'submit';
    mainHtml = renderSubmitView(
      appState.submit,
      getSubmissionsLog(),
      getIssueReportsLog()
    );
  } else {
    navKey = 'directory';
    mainHtml = renderDirectoryView(appState.directory, appState.savedSlugs);
  }

  const savedApps = appState.savedSlugs.map((s) => APP_MAP.get(s)).filter(Boolean);

  root.innerHTML = `
    ${renderHeader({
      routeName: navKey,
      savedCount: savedApps.length,
      theme: appState.theme,
    })}
    <main>${mainHtml}</main>
    ${renderFooter()}
    ${renderSavedDrawer(savedApps, appState.drawerOpen)}
    ${renderToastContainer()}
  `;

  bindViewEvents(route);

  if (wasSearchFocused) {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.focus({ preventScroll: true });
      if (selStart !== null && selEnd !== null) {
        try {
          searchInput.setSelectionRange(selStart, selEnd);
        } catch {
          // ignore on non-selectable inputs
        }
      }
    }
  }
}

function resetDirectoryFilters() {
  appState.directory.query = '';
  appState.directory.status = 'all';
  appState.directory.channels = [];
  appState.directory.category = 'all';
  appState.directory.license = 'all';
  appState.directory.sizeBucket = 'all';
  appState.directory.sort = 'health';
}

function bindViewEvents(route) {
  // Header & Drawer controls
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      appState.theme = setThemePreference(appState.theme === 'dark' ? 'light' : 'dark');
      render();
    });
  }

  const openDrawerBtn = document.getElementById('open-saved-drawer-btn');
  if (openDrawerBtn) {
    openDrawerBtn.addEventListener('click', () => {
      appState.drawerOpen = true;
      render();
    });
  }

  const closeDrawerBtn = document.getElementById('close-saved-drawer-btn');
  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', () => {
      appState.drawerOpen = false;
      render();
    });
  }

  const backdrop = document.getElementById('saved-drawer-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        appState.drawerOpen = false;
        render();
      }
    });
  }

  // Saved Drawer item removal & exports
  document.querySelectorAll('[data-remove-saved]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-remove-saved');
      const res = toggleSavedSlug(slug);
      appState.savedSlugs = res.slugs;
      showToast('Dihapus dari Daftar Pilihan.');
      render();
    });
  });

  const drawerDlBtn = document.getElementById('drawer-download-obtainium-btn');
  if (drawerDlBtn) {
    drawerDlBtn.addEventListener('click', () => {
      const savedApps = appState.savedSlugs.map((s) => APP_MAP.get(s)).filter(Boolean);
      const json = buildObtainiumBulkExport(savedApps);
      triggerJsonDownload('foss-tracker-obtainium.json', json);
      showToast(`Mengunduh Obtainium JSON (${savedApps.length} aplikasi).`);
    });
  }

  const drawerMdBtn = document.getElementById('drawer-copy-markdown-btn');
  if (drawerMdBtn) {
    drawerMdBtn.addEventListener('click', async () => {
      const savedApps = appState.savedSlugs.map((s) => APP_MAP.get(s)).filter(Boolean);
      await copyTextToClipboard(buildMarkdownList(savedApps, 'Daftar Pilihan FOSS Tracker'));
      showToast('Daftar Markdown disalin ke papan klip.');
    });
  }

  const drawerUrlsBtn = document.getElementById('drawer-copy-urls-btn');
  if (drawerUrlsBtn) {
    drawerUrlsBtn.addEventListener('click', async () => {
      const savedApps = appState.savedSlugs.map((s) => APP_MAP.get(s)).filter(Boolean);
      await copyTextToClipboard(buildPlainUrlList(savedApps));
      showToast('Daftar URL repository disalin.');
    });
  }

  const clearSavedBtn = document.getElementById('drawer-clear-all-btn');
  if (clearSavedBtn) {
    clearSavedBtn.addEventListener('click', () => {
      appState.savedSlugs = setSavedSlugs([]);
      showToast('Daftar Pilihan dikosongkan.');
      render();
    });
  }

  // Global Toggle Save buttons
  document.querySelectorAll('[data-toggle-save]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-toggle-save');
      const app = APP_MAP.get(slug);
      const res = toggleSavedSlug(slug);
      appState.savedSlugs = res.slugs;
      showToast(
        res.saved
          ? `${app ? app.name : slug} disimpan ke Daftar Pilihan.`
          : `${app ? app.name : slug} dihapus dari Daftar Pilihan.`
      );
      render();
    });
  });

  // Quick Obtainium copy buttons in directory
  document.querySelectorAll('[data-copy-obtainium]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const slug = btn.getAttribute('data-copy-obtainium');
      const app = APP_MAP.get(slug);
      if (!app) return;
      await copyTextToClipboard(getRepoUrl(app.repo));
      showToast(`URL repository ${app.name} disalin untuk Obtainium.`);
    });
  });

  // Generic copy-text buttons
  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const txt = btn.getAttribute('data-copy-text') || '';
      await copyTextToClipboard(txt);
      showToast('Berhasil disalin ke papan klip.');
    });
  });

  // Directory events
  if (route.name === 'directory') {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        appState.directory.query = e.target.value;
        render({ preserveSearchFocus: true });
      });
    }

    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        appState.directory.query = '';
        render();
        document.getElementById('search-input')?.focus();
      });
    }

    document.querySelectorAll('[data-quick-intent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.directory.query = btn.getAttribute('data-quick-intent') || '';
        render();
      });
    });

    const mobileFilterBtn = document.getElementById('mobile-filter-toggle-btn');
    if (mobileFilterBtn) {
      mobileFilterBtn.addEventListener('click', () => {
        appState.directory.mobileFiltersOpen = !appState.directory.mobileFiltersOpen;
        render();
      });
    }

    document.querySelectorAll('[data-filter-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.directory.status = btn.getAttribute('data-filter-status') || 'all';
        render();
      });
    });

    document.querySelectorAll('[data-filter-channel]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const key = chk.getAttribute('data-filter-channel');
        const current = new Set(appState.directory.channels);
        if (chk.checked) current.add(key);
        else current.delete(key);
        appState.directory.channels = Array.from(current);
        render();
      });
    });

    document.querySelectorAll('[data-filter-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.directory.category = btn.getAttribute('data-filter-category') || 'all';
        render();
      });
    });

    document.querySelectorAll('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.directory.sizeBucket = btn.getAttribute('data-filter-size') || 'all';
        render();
      });
    });

    const licenseSel = document.getElementById('filter-license-select');
    if (licenseSel) {
      licenseSel.addEventListener('change', (e) => {
        appState.directory.license = e.target.value;
        render();
      });
    }

    const sortSel = document.getElementById('sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', (e) => {
        appState.directory.sort = e.target.value;
        render();
      });
    }

    document.getElementById('view-mode-ledger')?.addEventListener('click', () => {
      appState.directory.viewMode = 'ledger';
      render();
    });
    document.getElementById('view-mode-grid')?.addEventListener('click', () => {
      appState.directory.viewMode = 'grid';
      render();
    });

    document.querySelectorAll('[data-remove-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-remove-chip');
        if (key === 'query') appState.directory.query = '';
        else if (key === 'status') appState.directory.status = 'all';
        else if (key === 'category') appState.directory.category = 'all';
        else if (key === 'sizeBucket') appState.directory.sizeBucket = 'all';
        else if (key === 'license') appState.directory.license = 'all';
        else if (key && key.startsWith('channel:')) {
          const ch = key.split(':')[1];
          appState.directory.channels = appState.directory.channels.filter((c) => c !== ch);
        }
        render();
      });
    });

    document.querySelectorAll('[data-reset-filters]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resetDirectoryFilters();
        render();
      });
    });
  }

  // Detail view events
  if (route.name === 'detail') {
    document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.detail.lightboxUrl = btn.getAttribute('data-open-lightbox') || null;
        render();
      });
    });

    document.getElementById('close-lightbox-btn')?.addEventListener('click', () => {
      appState.detail.lightboxUrl = null;
      render();
    });

    const lightboxBackdrop = document.getElementById('screenshot-lightbox');
    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener('click', (e) => {
        if (e.target === lightboxBackdrop) {
          appState.detail.lightboxUrl = null;
          render();
        }
      });
    }

    document.querySelectorAll('[data-obtainium-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.detail.obtainiumMode = btn.getAttribute('data-obtainium-mode') || 'url';
        render();
      });
    });

    document.querySelectorAll('[data-filter-from-detail]').forEach((link) => {
      link.addEventListener('click', () => {
        resetDirectoryFilters();
        appState.directory.category = link.getAttribute('data-filter-from-detail') || 'all';
      });
    });

    document.querySelectorAll('[data-search-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resetDirectoryFilters();
        appState.directory.query = btn.getAttribute('data-search-alt') || '';
        window.location.hash = '#/';
      });
    });

    const verifyBtn = document.getElementById('verify-live-github-btn');
    if (verifyBtn) {
      verifyBtn.addEventListener('click', async () => {
        const repo = verifyBtn.getAttribute('data-verify-repo');
        if (!repo) return;
        appState.detail.liveLoading = true;
        appState.detail.liveError = null;
        render();

        try {
          const live = await fetchLiveRepoMetadata(repo);
          if (live && !live.notFound) {
            setLiveMetaCache(repo, live);
            showToast(`Metadata live ${repo} berhasil diperbarui.`);
          } else {
            appState.detail.liveError = 'Repository tidak ditemukan di GitHub API.';
          }
        } catch (err) {
          appState.detail.liveError =
            err.message === 'RATE_LIMIT'
              ? 'Batas akses GitHub API publik penuh sementara. Menggunakan snapshot kurasi terakhir.'
              : 'Tidak dapat terhubung ke api.github.com dari peramban saat ini.';
        } finally {
          appState.detail.liveLoading = false;
          render();
        }
      });
    }

    const toggleReportBtn = document.getElementById('toggle-report-form-btn');
    if (toggleReportBtn) {
      toggleReportBtn.addEventListener('click', () => {
        appState.detail.reportOpen = !appState.detail.reportOpen;
        render();
      });
    }

    const reportForm = document.getElementById('issue-report-form');
    if (reportForm) {
      reportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const slug = reportForm.getAttribute('data-report-slug');
        const app = APP_MAP.get(slug);
        const reason = document.getElementById('report-reason')?.value || 'Koreksi data';
        const notes = document.getElementById('report-notes')?.value || '';
        addIssueReportLog({
          slug,
          appName: app ? app.name : slug,
          reason,
          notes,
        });
        appState.detail.reportOpen = false;
        showToast('Laporan koreksi dicatat ke log lokal.');
        render();
      });
    }
  }

  // Collections events
  document.querySelectorAll('[data-save-collection]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const colSlug = btn.getAttribute('data-save-collection');
      const col = CURATED_COLLECTIONS.find((c) => c.slug === colSlug);
      if (!col) return;
      appState.savedSlugs = addManySavedSlugs(col.appSlugs);
      showToast(`${col.appSlugs.length} aplikasi dari "${col.title}" disimpan ke Daftar Pilihan.`);
      render();
    });
  });

  document.querySelectorAll('[data-export-collection]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const colSlug = btn.getAttribute('data-export-collection');
      const col = CURATED_COLLECTIONS.find((c) => c.slug === colSlug);
      if (!col) return;
      const items = col.appSlugs.map((s) => APP_MAP.get(s)).filter(Boolean);
      triggerJsonDownload(`obtainium-${col.slug}.json`, buildObtainiumBulkExport(items));
      showToast(`Mengunduh Obtainium JSON untuk "${col.title}".`);
    });
  });

  // Submit repository view events
  if (route.name === 'submit') {
    const repoInputEl = document.getElementById('submit-repo-url');
    const catEl = document.getElementById('submit-category');
    const altEl = document.getElementById('submit-alternatives');
    const sumEl = document.getElementById('submit-summary');
    const notesEl = document.getElementById('submit-notes');

    repoInputEl?.addEventListener('input', (e) => {
      appState.submit.repoInput = e.target.value;
    });
    catEl?.addEventListener('change', (e) => {
      appState.submit.category = e.target.value;
    });
    altEl?.addEventListener('input', (e) => {
      appState.submit.alternatives = e.target.value;
    });
    sumEl?.addEventListener('input', (e) => {
      appState.submit.summary = e.target.value;
    });
    notesEl?.addEventListener('input', (e) => {
      appState.submit.notes = e.target.value;
    });

    const runValidation = async () => {
      appState.submit.validating = true;
      render();
      const result = await validateRepositorySubmission(appState.submit.repoInput, APPS);
      appState.submit.validating = false;
      appState.submit.validation = result;
      if (result.ok && !appState.submit.summary && result.metadata?.description) {
        appState.submit.summary = result.metadata.description;
      }
      render();
    };

    document.getElementById('run-validation-btn')?.addEventListener('click', runValidation);

    document.querySelectorAll('[data-submit-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const url = btn.getAttribute('data-submit-preset') || '';
        appState.submit.repoInput = url;
        if (url.includes('grayjay')) {
          appState.submit.category = 'media';
          appState.submit.alternatives = 'YouTube, Twitch, Kick';
          appState.submit.summary =
            'Pemutar video multi-platform bebas iklan dengan antrean dan langganan tersimpan di perangkat.';
          appState.submit.notes = 'Rilis APK universal tersedia langsung di GitHub Releases.';
        } else {
          appState.submit.alternatives = '';
          appState.submit.summary = '';
          appState.submit.notes = '';
        }
        runValidation();
      });
    });

    document.getElementById('submit-repo-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!appState.submit.validation || !appState.submit.validation.ok) {
        showToast('Validasi repository harus lolos sebelum disimpan.');
        return;
      }
      addSubmissionLog({
        repo: appState.submit.validation.repo,
        category: appState.submit.category,
        alternatives: appState.submit.alternatives,
        summary: appState.submit.summary,
        notes: appState.submit.notes,
      });
      showToast(`Pengajuan ${appState.submit.validation.repo} berhasil dicatat.`);
      appState.submit.repoInput = '';
      appState.submit.alternatives = '';
      appState.submit.summary = '';
      appState.submit.notes = '';
      appState.submit.validation = null;
      render();
    });
  }
}

// Global keyboard shortcuts ('/' to focus search, Escape to close drawer/lightbox)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (appState.detail.lightboxUrl) {
      appState.detail.lightboxUrl = null;
      render();
      return;
    }
    if (appState.drawerOpen) {
      appState.drawerOpen = false;
      render();
      return;
    }
  }

  if (
    e.key === '/' &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    document.activeElement &&
    !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
  ) {
    const searchEl = document.getElementById('search-input');
    if (searchEl) {
      e.preventDefault();
      searchEl.focus();
    }
  }
});

window.addEventListener('hashchange', () => {
  appState.drawerOpen = false;
  appState.detail.lightboxUrl = null;
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
});

// Initialize
setThemePreference(appState.theme);
render();
