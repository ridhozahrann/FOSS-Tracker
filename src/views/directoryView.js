import { CATEGORIES, LICENSE_OPTIONS } from '../data/apps.js';
import { CURATED_COLLECTIONS } from '../data/collections.js';
import {
  formatAndroidSdk,
  getAllApps,
  getCuratedApps,
  getReferenceDate,
  getSyncMeta,
  hasWideLoaded,
} from '../lib/catalog.js';
import { escapeHtml } from '../lib/dom.js';
import { formatIsoDateId, formatRelativeDate, getStatusMeta } from '../lib/health.js';
import {
  computeCatalogStats,
  computeFilterCounts,
  paginateResults,
  searchAndFilterApps,
  selectAppsPool,
} from '../lib/search.js';
import { renderAppEmblem } from '../components/appIcons.js';
import { icon } from '../components/icons.js';

const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c.label]));

const QUICK_INTENTS = [
  'pengganti YouTube',
  'debloat hp',
  'kompres pdf',
  'password manager',
  'catatan offline',
  'kirim file',
  '2fa',
  'peta offline',
];

function renderSparkline(series = [], isMuted = false) {
  const recent = series.slice(-6);
  const max = Math.max(1, ...recent);
  return `
    <span class="sparkline" title="Aktivitas rilis & pembaruan 6 periode terakhir" aria-hidden="true">
      ${recent
        .map((v) => {
          const pct = Math.max(16, Math.round((v / max) * 100));
          return `<span class="spark-bar ${isMuted || v === 0 ? 'is-muted' : ''}" style="height:${v === 0 ? 18 : pct}%;"></span>`;
        })
        .join('')}
    </span>
  `;
}

function renderStatusBadge(status) {
  const meta = getStatusMeta(status);
  return `
    <span class="status-badge status-${meta.tone}" title="${escapeHtml(meta.criterion)}">
      <span class="status-dot" aria-hidden="true"></span>
      <span>${escapeHtml(meta.shortLabel)}</span>
    </span>
  `;
}

function buildQuietMetaItems(app) {
  const parts = [];
  if (app.curated) {
    const alts = (app.alternatives || []).slice(0, 2);
    if (alts.length > 0) parts.push(`Pengganti ${alts.join(', ')}`);
  } else if (app.minSdk) {
    parts.push(`Min ${formatAndroidSdk(app.minSdk)}`);
  }

  parts.push(app.apkDirect ? 'APK Langsung' : 'Via F-Droid');
  if (app.fdroidUrl && app.apkDirect) parts.push('F-Droid');
  if (app.izzyUrl) parts.push('IzzyOnDroid');
  parts.push(app.license);
  if (Array.isArray(app.antiFeatures) && app.antiFeatures.length > 0) {
    parts.push(`${app.antiFeatures.length} Anti-Feature`);
  }
  return parts;
}

function renderLedgerRow(app, savedSet, appLookup, refDate) {
  const isSaved = savedSet.has(app.slug);
  const successor = app.successorSlug ? appLookup.get(app.successorSlug) : null;
  const isMutedSpark = app.status === 'arsip';
  const metaParts = buildQuietMetaItems(app);
  const catLabel = CATEGORY_MAP.get(app.category) || app.category;
  const shortMomentum = String(app.recentMomentum || '').replace(' / 90h', '');

  return `
    <article class="ledger-row ${app.status === 'arsip' ? 'is-archived' : ''}" data-app-slug="${escapeHtml(app.slug)}">
      <div class="ledger-main">
        ${renderAppEmblem(app)}
        <div style="min-width:0;flex:1;">
          <div class="ledger-title-line">
            <a href="#/app/${escapeHtml(app.slug)}" class="app-name-link">${escapeHtml(app.name)}</a>
            ${renderStatusBadge(app.status)}
            ${
              app.curated && app.matchReason
                ? `<span class="tag tag-match">${escapeHtml(app.matchReason.label)}</span>`
                : !app.curated
                  ? `<span class="tag">Indeks Luas</span>`
                  : ''
            }
          </div>
          <p class="app-tagline">${escapeHtml(app.tagline)}</p>
          <div class="ledger-meta-line">
            ${metaParts.map((p) => `<span>${escapeHtml(p)}</span>`).join('<span class="meta-sep" aria-hidden="true">·</span>')}
          </div>
          ${
            app.status === 'arsip' && successor
              ? `
                <div class="archived-inline-note">
                  Proyek diarsipkan · Penerus aktif:
                  <a href="#/app/${escapeHtml(successor.slug)}">${escapeHtml(successor.name)}</a>
                </div>
              `
              : ''
          }
        </div>
      </div>

      <div class="ledger-release-col">
        <div class="mono ledger-primary-val">${escapeHtml(app.latestVersion || '—')} · ${escapeHtml(formatRelativeDate(app.latestReleaseDate, refDate))}</div>
        <div class="ledger-secondary-val">${app.apkSizeMb ? `${app.apkSizeMb} MB · ` : ''}${escapeHtml(catLabel)}</div>
      </div>

      <div class="ledger-rhythm-col">
        ${
          Array.isArray(app.activitySeries) && app.activitySeries.length > 0
            ? `${renderSparkline(app.activitySeries, isMutedSpark)}<span class="mono ledger-rhythm-val">${escapeHtml(shortMomentum)}</span>`
            : `<span class="mono ledger-rhythm-val" title="Target Android SDK">${app.targetSdk ? `Target ${escapeHtml(formatAndroidSdk(app.targetSdk))}` : 'Terverifikasi'}</span>`
        }
      </div>

      <div class="ledger-actions">
        <button
          type="button"
          class="btn btn-sm btn-icon btn-quiet"
          data-copy-obtainium="${escapeHtml(app.slug)}"
          aria-label="Salin URL ${escapeHtml(app.name)} untuk Obtainium"
          title="Salin URL untuk Obtainium"
        >
          ${icon('copy', 14)}
        </button>
        <button
          type="button"
          class="btn btn-sm btn-icon ${isSaved ? 'btn-primary' : 'btn-quiet'}"
          data-toggle-save="${escapeHtml(app.slug)}"
          aria-label="${isSaved ? 'Hapus dari Daftar Pilihan' : 'Simpan ke Daftar Pilihan'}"
          title="${isSaved ? 'Tersimpan di Daftar Pilihan' : 'Simpan ke Daftar Pilihan'}"
        >
          ${isSaved ? icon('bookmarkFilled', 14) : icon('bookmark', 14)}
        </button>
      </div>
    </article>
  `;
}

function renderGridCard(app, savedSet, appLookup, refDate) {
  const isSaved = savedSet.has(app.slug);
  const successor = app.successorSlug ? appLookup.get(app.successorSlug) : null;
  const metaParts = buildQuietMetaItems(app);

  return `
    <article class="catalog-card ${app.status === 'arsip' ? 'is-archived' : ''}" data-app-slug="${escapeHtml(app.slug)}">
      <div>
        <div class="catalog-card-head">
          ${renderAppEmblem(app)}
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <a href="#/app/${escapeHtml(app.slug)}" class="app-name-link">${escapeHtml(app.name)}</a>
              ${renderStatusBadge(app.status)}
            </div>
            <div class="repo-slug">${escapeHtml(app.repo || app.packageId || '')}</div>
          </div>
        </div>
        <p class="app-tagline" style="margin-top:10px;">${escapeHtml(app.tagline)}</p>
        ${
          app.matchReason
            ? `<div style="margin-bottom:6px;"><span class="tag tag-match">${escapeHtml(app.matchReason.label)}</span></div>`
            : ''
        }
        <div class="ledger-meta-line">
          ${metaParts.map((p) => `<span>${escapeHtml(p)}</span>`).join('<span class="meta-sep" aria-hidden="true">·</span>')}
        </div>
        ${
          app.status === 'arsip' && successor
            ? `
              <div class="archived-inline-note">
                Diarsipkan · Penerus: <a href="#/app/${escapeHtml(successor.slug)}">${escapeHtml(successor.name)}</a>
              </div>
            `
            : ''
        }
      </div>

      <div class="catalog-card-foot">
        <div class="mono" style="font-size:12px;color:var(--ink-secondary);">
          ${escapeHtml(app.latestVersion || '—')} · ${escapeHtml(formatRelativeDate(app.latestReleaseDate, refDate))} · ${app.apkSizeMb} MB
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <a href="#/app/${escapeHtml(app.slug)}" class="btn btn-sm">Detail</a>
          <button
            type="button"
            class="btn btn-sm btn-icon ${isSaved ? 'btn-primary' : 'btn-quiet'}"
            data-toggle-save="${escapeHtml(app.slug)}"
            aria-label="${isSaved ? 'Hapus dari Daftar Pilihan' : 'Simpan ke Daftar Pilihan'}"
          >
            ${isSaved ? icon('bookmarkFilled', 14) : icon('bookmark', 14)}
          </button>
        </div>
      </div>
    </article>
  `;
}

function buildActiveFilterChips(state) {
  const chips = [];
  if (state.query) chips.push({ key: 'query', label: `Cari: "${state.query}"` });
  if (state.status !== 'all') chips.push({ key: 'status', label: `Status: ${getStatusMeta(state.status).shortLabel}` });
  if (state.channels.includes('apkDirect')) chips.push({ key: 'channel:apkDirect', label: 'APK Langsung' });
  if (state.channels.includes('fdroid')) chips.push({ key: 'channel:fdroid', label: 'F-Droid' });
  if (state.channels.includes('izzy')) chips.push({ key: 'channel:izzy', label: 'IzzyOnDroid' });
  if (state.cleanPrivacyOnly) chips.push({ key: 'cleanPrivacyOnly', label: 'Bebas Anti-Features' });
  if (state.category !== 'all') chips.push({ key: 'category', label: CATEGORY_MAP.get(state.category) || state.category });
  if (state.sizeBucket !== 'all') {
    const sizeLabels = { lt10: '< 10 MB', '10to30': '10–30 MB', gt30: '> 30 MB' };
    chips.push({ key: 'sizeBucket', label: sizeLabels[state.sizeBucket] });
  }
  if (state.license !== 'all') chips.push({ key: 'license', label: state.license });
  return chips;
}

function renderPagination(paged) {
  if (paged.totalPages <= 1) return '';
  return `
    <nav class="pagination-bar" aria-label="Navigasi halaman katalog">
      <button
        type="button"
        class="btn btn-sm"
        data-page-target="${paged.page - 1}"
        ${paged.page <= 1 ? 'disabled' : ''}
      >
        ${icon('arrowLeft', 14)}
        <span>Sebelumnya</span>
      </button>
      <span class="mono pagination-info">
        Halaman <strong>${paged.page}</strong> dari ${paged.totalPages} · ${paged.totalItems} aplikasi
      </span>
      <button
        type="button"
        class="btn btn-sm"
        data-page-target="${paged.page + 1}"
        ${paged.page >= paged.totalPages ? 'disabled' : ''}
      >
        <span>Berikutnya</span>
        ${icon('arrowRight', 14)}
      </button>
    </nav>
  `;
}

export function renderDirectoryView(state, savedSlugs) {
  const allApps = getAllApps();
  const curatedApps = getCuratedApps();
  const syncMeta = getSyncMeta();
  const refDate = getReferenceDate();
  const appLookup = new Map(allApps.map((a) => [a.slug, a]));

  const statsAll = computeCatalogStats(allApps);
  const poolForCounts = selectAppsPool(allApps, state);
  const counts = computeFilterCounts(poolForCounts);
  const results = searchAndFilterApps(allApps, state, refDate);
  const paged = paginateResults(results, state.page || 1, 24);
  const savedSet = new Set(savedSlugs);
  const activeChips = buildActiveFilterChips(state);
  const wideReady = hasWideLoaded();
  const hasSearch = String(state.query || '').trim().length > 0;

  return `
    <div class="container page-main" id="main-content">
      <section class="command-strip" aria-labelledby="directory-heading">
        <div class="command-top">
          <div>
            <h1 id="directory-heading" class="page-title">Direktori Aplikasi Android Open-Source</h1>
            <p class="page-subtitle">
              Alternatif harian bebas iklan dengan pemantau kesehatan proyek dan rilis <code>.apk</code> resmi.
            </p>
          </div>
          <div class="colophon-inline mono" aria-label="Ringkasan status katalog">
            <span><strong>${statsAll.total.toLocaleString('id-ID')}</strong> aplikasi</span>
            <span aria-hidden="true">·</span>
            <span style="color:var(--status-active-fg);"><strong>${statsAll.aktif.toLocaleString('id-ID')}</strong> aktif</span>
            <span aria-hidden="true">·</span>
            <span>${curatedApps.length} kurasi</span>
            <span aria-hidden="true">·</span>
            <span>Sinkron ${escapeHtml(formatIsoDateId(syncMeta.syncedAt))}</span>
          </div>
        </div>

        <div class="search-tray">
          <span class="search-tray-icon">${icon('search', 17)}</span>
          <input
            id="search-input"
            class="search-input"
            type="search"
            value="${escapeHtml(state.query)}"
            placeholder="Cari dari ${statsAll.total.toLocaleString('id-ID')} aplikasi (mis. 'pengganti YouTube', 'debloat hp', 'kompres pdf', 'password manager')..."
            aria-label="Cari aplikasi Android open-source berdasarkan nama, fungsi, atau alternatif"
            autocomplete="off"
          />
          ${
            state.query
              ? `<button type="button" class="btn btn-sm btn-quiet" id="clear-search-btn" aria-label="Hapus kata kunci">${icon('close', 14)}<span>Hapus</span></button>`
              : `<kbd class="kbd-hint" title="Tekan / untuk langsung mengetik">/</kbd>`
          }
        </div>

        <div class="intent-row">
          <span class="intent-label">Coba:</span>
          ${QUICK_INTENTS.map(
            (q) =>
              `<button type="button" class="intent-chip" data-quick-intent="${escapeHtml(q)}">${escapeHtml(q)}</button>`
          ).join('')}
        </div>
      </section>

      <div class="directory-layout">
        <aside id="filter-sidebar" class="filter-sidebar ${state.mobileFiltersOpen ? 'is-open' : ''}" aria-label="Penyaring Katalog">
          <div class="filter-sidebar-header">
            <h2 class="filter-sidebar-title">Penyaring</h2>
            ${
              activeChips.length
                ? `<button type="button" class="btn btn-sm btn-quiet" data-reset-filters style="padding:3px 7px;">Reset</button>`
                : ''
            }
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Status Pemeliharaan</h3>
            ${[
              { id: 'all', label: 'Semua Status', count: counts.status.all },
              { id: 'aktif', label: 'Aktif Dirawat', count: counts.status.aktif },
              { id: 'jarang', label: 'Jarang Diperbarui', count: counts.status.jarang },
              { id: 'arsip', label: 'Tidak Aktif / Diarsipkan', count: counts.status.arsip },
            ]
              .map(
                (opt) => `
                  <button
                    type="button"
                    class="filter-option ${state.status === opt.id ? 'is-active' : ''}"
                    data-filter-status="${opt.id}"
                  >
                    <span class="filter-option-left">${escapeHtml(opt.label)}</span>
                    <span class="filter-count">${opt.count}</span>
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Rilis &amp; Kebersihan</h3>
            <label class="filter-check">
              <input type="checkbox" data-filter-channel="apkDirect" ${state.channels.includes('apkDirect') ? 'checked' : ''} />
              <span>APK Langsung</span>
              <span class="filter-count">${counts.channels.apkDirect}</span>
            </label>
            <label class="filter-check">
              <input type="checkbox" data-filter-channel="fdroid" ${state.channels.includes('fdroid') ? 'checked' : ''} />
              <span>F-Droid</span>
              <span class="filter-count">${counts.channels.fdroid}</span>
            </label>
            <label class="filter-check">
              <input type="checkbox" data-filter-channel="izzy" ${state.channels.includes('izzy') ? 'checked' : ''} />
              <span>IzzyOnDroid</span>
              <span class="filter-count">${counts.channels.izzy}</span>
            </label>
            <label class="filter-check" title="Hanya tampilkan aplikasi tanpa catatan Anti-Features di F-Droid/IzzyOnDroid">
              <input type="checkbox" id="filter-clean-privacy" ${state.cleanPrivacyOnly ? 'checked' : ''} />
              <span>Bebas Anti-Features</span>
              <span class="filter-count">${counts.cleanPrivacy}</span>
            </label>
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Kategori</h3>
            <button
              type="button"
              class="filter-option ${state.category === 'all' ? 'is-active' : ''}"
              data-filter-category="all"
            >
              <span>Semua Kategori</span>
              <span class="filter-count">${counts.categories.all}</span>
            </button>
            ${CATEGORIES.map(
              (cat) => `
                <button
                  type="button"
                  class="filter-option ${state.category === cat.id ? 'is-active' : ''}"
                  data-filter-category="${cat.id}"
                >
                  <span>${escapeHtml(cat.label)}</span>
                  <span class="filter-count">${counts.categories[cat.id] || 0}</span>
                </button>
              `
            ).join('')}
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Ukuran APK</h3>
            ${[
              { id: 'all', label: 'Semua Ukuran', count: counts.sizes.all },
              { id: 'lt10', label: 'Ringan (< 10 MB)', count: counts.sizes.lt10 },
              { id: '10to30', label: 'Menengah (10–30 MB)', count: counts.sizes['10to30'] },
              { id: 'gt30', label: 'Besar (> 30 MB)', count: counts.sizes.gt30 },
            ]
              .map(
                (sz) => `
                  <button
                    type="button"
                    class="filter-option ${state.sizeBucket === sz.id ? 'is-active' : ''}"
                    data-filter-size="${sz.id}"
                  >
                    <span>${escapeHtml(sz.label)}</span>
                    <span class="filter-count">${sz.count}</span>
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="filter-group">
            <label for="filter-license-select" class="filter-group-title" style="display:block;">Lisensi</label>
            <select id="filter-license-select" class="filter-select">
              <option value="all" ${state.license === 'all' ? 'selected' : ''}>Semua Lisensi (${counts.licenses.all})</option>
              ${LICENSE_OPTIONS.map(
                (lic) =>
                  `<option value="${lic}" ${state.license === lic ? 'selected' : ''}>${lic} (${counts.licenses[lic] || 0})</option>`
              ).join('')}
              <option value="Lainnya" ${state.license === 'Lainnya' ? 'selected' : ''}>Lainnya (${counts.licenses.Lainnya || 0})</option>
            </select>
          </div>
        </aside>

        <section aria-label="Hasil Direktori Aplikasi">
          <div class="results-toolbar">
            <div class="results-summary">
              <div class="segmented" role="group" aria-label="Cakupan direktori">
                <button
                  type="button"
                  id="scope-curated-btn"
                  class="segmented-btn ${!hasSearch && state.scope === 'curated' ? 'is-active' : ''}"
                  data-scope="curated"
                >
                  <span>Pilihan Kurasi</span>
                  <span class="scope-count mono">${curatedApps.length}</span>
                </button>
                <button
                  type="button"
                  id="scope-all-btn"
                  class="segmented-btn ${hasSearch || state.scope === 'all' ? 'is-active' : ''}"
                  data-scope="all"
                  title="Tampilkan seluruh indeks F-Droid & IzzyOnDroid yang telah disaring"
                >
                  <span>Semua Indeks</span>
                  <span class="scope-count mono">${wideReady ? allApps.length.toLocaleString('id-ID') : '...'}</span>
                </button>
              </div>
              <span class="bias-hint" id="results-count-label">
                ${paged.totalItems.toLocaleString('id-ID')} hasil${hasSearch ? ' di seluruh indeks' : ''}
              </span>
            </div>

            <div class="toolbar-controls">
              <button
                type="button"
                class="btn btn-sm mobile-filter-inline-btn"
                id="mobile-filter-toggle-btn"
                aria-expanded="${state.mobileFiltersOpen ? 'true' : 'false'}"
                aria-controls="filter-sidebar"
              >
                ${icon('filter', 14)}
                <span>Filter${activeChips.length ? ` (${activeChips.length})` : ''}</span>
              </button>

              <label for="sort-select" class="sr-only">Urutkan aplikasi</label>
              <select id="sort-select" class="sort-select">
                <option value="health" ${state.sort === 'health' ? 'selected' : ''}>Urut: Kesehatan</option>
                <option value="newest" ${state.sort === 'newest' ? 'selected' : ''}>Urut: Rilis Terbaru</option>
                <option value="smallest" ${state.sort === 'smallest' ? 'selected' : ''}>Urut: Ukuran Terkecil</option>
                <option value="momentum" ${state.sort === 'momentum' ? 'selected' : ''}>Urut: Momentum</option>
                <option value="name" ${state.sort === 'name' ? 'selected' : ''}>Urut: Nama (A–Z)</option>
              </select>

              <div class="segmented" role="group" aria-label="Mode tampilan daftar">
                <button
                  type="button"
                  id="view-mode-ledger"
                  class="segmented-btn ${state.viewMode === 'ledger' ? 'is-active' : ''}"
                  aria-pressed="${state.viewMode === 'ledger'}"
                  title="Tampilan Indeks"
                >
                  ${icon('list', 14)}
                  <span class="seg-label">Indeks</span>
                </button>
                <button
                  type="button"
                  id="view-mode-grid"
                  class="segmented-btn ${state.viewMode === 'grid' ? 'is-active' : ''}"
                  aria-pressed="${state.viewMode === 'grid'}"
                  title="Tampilan Katalog"
                >
                  ${icon('grid', 14)}
                  <span class="seg-label">Katalog</span>
                </button>
              </div>
            </div>
          </div>

          ${
            activeChips.length > 0
              ? `
                <div class="active-chips" aria-label="Filter aktif">
                  ${activeChips
                    .map(
                      (c) => `
                        <button type="button" class="active-chip" data-remove-chip="${escapeHtml(c.key)}">
                          <span>${escapeHtml(c.label)}</span>
                          ${icon('close', 12)}
                        </button>
                      `
                    )
                    .join('')}
                  <button type="button" class="btn btn-sm btn-quiet" data-reset-filters>Reset</button>
                </div>
              `
              : ''
          }

          ${
            paged.items.length === 0
              ? `
                <div class="empty-state">
                  <p style="margin:0 0 8px;font-weight:700;font-size:16px;">Tidak ada aplikasi yang cocok dengan kriteria saat ini.</p>
                  <p style="margin:0 0 16px;font-size:14px;color:var(--ink-secondary);">
                    Coba hapus sebagian filter atau cari dengan fungsi umum seperti "catatan offline", "kompres pdf", atau "password manager".
                  </p>
                  <button type="button" class="btn btn-primary" data-reset-filters>Tampilkan Semua Aplikasi</button>
                </div>
              `
              : state.viewMode === 'grid'
                ? `<div class="catalog-grid">${paged.items.map((app) => renderGridCard(app, savedSet, appLookup, refDate)).join('')}</div>`
                : `
                  <div class="ledger-list">
                    <div class="ledger-head-row" aria-hidden="true">
                      <span>Aplikasi</span>
                      <span>Rilis &amp; Ukuran</span>
                      <span>Ritme</span>
                      <span style="text-align:right;">Aksi</span>
                    </div>
                    ${paged.items.map((app) => renderLedgerRow(app, savedSet, appLookup, refDate)).join('')}
                  </div>
                `
          }

          ${renderPagination(paged)}

          <div class="teaser-strip">
            <div>
              <strong style="display:block;font-size:14.5px;">Siapkan HP baru atau cari daftar tematik?</strong>
              <span style="font-size:13px;color:var(--ink-secondary);">
                Jelajahi ${CURATED_COLLECTIONS.length} koleksi kurasi siap pakai atau ajukan repository baru.
              </span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="#/koleksi" class="btn btn-sm">Koleksi Kurasi</a>
              <a href="#/ajukan" class="btn btn-sm">Ajukan Repo</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}
