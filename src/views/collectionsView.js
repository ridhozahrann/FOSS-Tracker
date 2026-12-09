import { CURATED_COLLECTIONS } from '../data/collections.js';
import { getAppBySlug, getReferenceDate } from '../lib/catalog.js';
import { escapeHtml } from '../lib/dom.js';
import { formatRelativeDate, getStatusMeta } from '../lib/health.js';
import { renderAppEmblem } from '../components/appIcons.js';
import { icon } from '../components/icons.js';

function resolveCollectionApps(col) {
  return (col.appSlugs || []).map((slug) => getAppBySlug(slug)).filter(Boolean);
}

export function renderCollectionsIndexView() {
  return `
    <div class="container page-main" id="main-content">
      <section class="command-strip">
        <div class="command-top" style="margin-bottom:0;">
          <div>
            <h1 class="page-title">Koleksi Kurasi Tematik</h1>
            <p class="page-subtitle">
              Daftar aplikasi pilihan berbasis skenario penggunaan nyata—siap dibandingkan, disimpan ke Daftar Pilihan, dan diekspor sekaligus ke Obtainium.
            </p>
          </div>
          <a href="#/" class="btn btn-sm">
            ${icon('arrowLeft', 14)}
            <span>Kembali ke Direktori</span>
          </a>
        </div>
      </section>

      <div class="collections-grid">
        ${CURATED_COLLECTIONS.map((col) => {
          const items = resolveCollectionApps(col);
          const totalSize = items.reduce((sum, a) => sum + (Number(a.apkSizeMb) || 0), 0);
          return `
            <article class="collection-card">
              <div>
                <div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px;">
                  ${items.length} aplikasi · ~${totalSize.toFixed(1)} MB total · Target: ${escapeHtml(col.audience)}
                </div>
                <h2 class="collection-card-title">
                  <a href="#/koleksi/${escapeHtml(col.slug)}" style="text-decoration:none;">
                    ${escapeHtml(col.title)}
                  </a>
                </h2>
                <p style="margin:0 0 14px;font-size:14px;color:var(--ink-secondary);">
                  ${escapeHtml(col.subtitle)}
                </p>

                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">
                  ${items
                    .map(
                      (app) => `
                        <a href="#/app/${escapeHtml(app.slug)}" class="tag" style="padding:4px 8px;gap:6px;">
                          <span>${escapeHtml(app.name)}</span>
                        </a>
                      `
                    )
                    .join('')}
                </div>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:14px;border-top:1px solid var(--border-hairline);flex-wrap:wrap;">
                <a href="#/koleksi/${escapeHtml(col.slug)}" class="btn btn-sm btn-primary">
                  <span>Buka Perbandingan</span>
                  ${icon('arrowRight', 14)}
                </a>
                <button
                  type="button"
                  class="btn btn-sm"
                  data-save-collection="${escapeHtml(col.slug)}"
                >
                  ${icon('bookmark', 14)}
                  <span>Simpan Semua</span>
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function renderCollectionDetailView(slug, savedSlugs) {
  const col = CURATED_COLLECTIONS.find((c) => c.slug === slug);
  if (!col) {
    return `
      <div class="container page-main" id="main-content">
        <div class="empty-state">
          <h1 class="page-title">Koleksi Tidak Ditemukan</h1>
          <a href="#/koleksi" class="btn btn-primary">Lihat Semua Koleksi</a>
        </div>
      </div>
    `;
  }

  const items = resolveCollectionApps(col);
  const refDate = getReferenceDate();
  const totalSize = items.reduce((sum, a) => sum + (Number(a.apkSizeMb) || 0), 0);
  const savedSet = new Set(savedSlugs);

  return `
    <div class="container page-main" id="main-content">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Direktori</a>
        <span aria-hidden="true">/</span>
        <a href="#/koleksi">Koleksi Kurasi</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--ink-primary);font-weight:600;">${escapeHtml(col.title)}</span>
      </nav>

      <section class="command-strip">
        <div class="command-top" style="margin-bottom:14px;">
          <div>
            <h1 class="page-title">${escapeHtml(col.title)}</h1>
            <p class="page-subtitle">${escapeHtml(col.subtitle)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="col-save-all-btn" data-save-collection="${escapeHtml(col.slug)}">
              ${icon('bookmark', 15)}
              <span>Simpan Semua ke Daftar Pilihan</span>
            </button>
            <button type="button" class="btn" id="col-download-obtainium-btn" data-export-collection="${escapeHtml(col.slug)}">
              ${icon('download', 15)}
              <span>Unduh Obtainium JSON</span>
            </button>
          </div>
        </div>
        <p style="margin:0;padding:12px 14px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:var(--radius-sm);font-size:13.5px;color:var(--ink-secondary);">
          <strong>Catatan Kurator:</strong> ${escapeHtml(col.editorialNote)}
          <span class="mono" style="margin-left:8px;color:var(--ink-muted);">(${items.length} aplikasi · ~${totalSize.toFixed(1)} MB)</span>
        </p>
      </section>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Aplikasi</th>
              <th>Menggantikan</th>
              <th>Status &amp; Rilis</th>
              <th>Ukuran APK</th>
              <th>Kanal Rilis</th>
              <th style="text-align:right;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${items
              .map((app) => {
                const st = getStatusMeta(app.status);
                const isSaved = savedSet.has(app.slug);
                return `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        ${renderAppEmblem(app)}
                        <div>
                          <a href="#/app/${escapeHtml(app.slug)}" class="app-name-link" style="font-size:14.5px;">${escapeHtml(app.name)}</a>
                          <div style="font-size:12.5px;color:var(--ink-secondary);max-width:340px;">${escapeHtml(app.tagline)}</div>
                        </div>
                      </div>
                    </td>
                    <td>${escapeHtml((app.alternatives || []).slice(0, 2).join(', ') || '—')}</td>
                    <td>
                      <span class="status-badge status-${st.tone}">${escapeHtml(st.shortLabel)}</span>
                      <div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;">
                        ${escapeHtml(app.latestVersion)} · ${escapeHtml(formatRelativeDate(app.latestReleaseDate, refDate))}
                      </div>
                    </td>
                    <td class="mono">${app.apkSizeMb} MB</td>
                    <td>
                      <div style="display:flex;gap:5px;flex-wrap:wrap;">
                        ${app.apkDirect ? '<span class="tag tag-apk">APK</span>' : ''}
                        ${app.fdroidUrl ? '<span class="tag tag-fdroid">F-Droid</span>' : ''}
                        ${app.izzyUrl ? '<span class="tag">Izzy</span>' : ''}
                      </div>
                    </td>
                    <td style="text-align:right;">
                      <div style="display:inline-flex;gap:6px;">
                        <a href="#/app/${escapeHtml(app.slug)}" class="btn btn-sm">Detail</a>
                        <button
                          type="button"
                          class="btn btn-sm btn-icon ${isSaved ? 'btn-primary' : ''}"
                          data-toggle-save="${escapeHtml(app.slug)}"
                          aria-label="${isSaved ? 'Hapus dari Daftar Pilihan' : 'Simpan ke Daftar Pilihan'}"
                        >
                          ${isSaved ? icon('bookmarkFilled', 14) : icon('bookmark', 14)}
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
