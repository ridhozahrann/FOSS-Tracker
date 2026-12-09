import { escapeHtml } from '../lib/dom.js';
import { getStatusMeta } from '../lib/health.js';
import { renderAppEmblem } from './appIcons.js';
import { icon } from './icons.js';

export function renderSavedDrawer(savedApps, isOpen) {
  const totalSize = savedApps.reduce((sum, app) => sum + (Number(app.apkSizeMb) || 0), 0);
  const activeCount = savedApps.filter((a) => a.status === 'aktif').length;

  return `
    <div
      class="drawer-backdrop"
      id="saved-drawer-backdrop"
      ${isOpen ? '' : 'hidden'}
    >
      <aside
        class="saved-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="saved-drawer-title"
      >
        <div class="drawer-head">
          <div>
            <h2 id="saved-drawer-title" class="panel-title" style="margin:0;">Daftar Pilihan</h2>
            <div class="mono" style="font-size:12px;color:var(--ink-muted);margin-top:2px;">
              ${savedApps.length} aplikasi · ~${totalSize.toFixed(1)} MB · ${activeCount} aktif
            </div>
          </div>
          <button type="button" class="btn btn-icon btn-quiet" id="close-saved-drawer-btn" aria-label="Tutup Daftar Pilihan">
            ${icon('close', 18)}
          </button>
        </div>

        <div class="drawer-body">
          ${
            savedApps.length === 0
              ? `
                <div class="empty-state" style="margin-top:0;">
                  <p style="margin:0 0 8px;font-weight:600;">Belum ada aplikasi disimpan.</p>
                  <p style="margin:0 0 14px;font-size:13.5px;color:var(--ink-secondary);">
                    Simpan aplikasi dari direktori atau koleksi kurasi untuk diekspor ke Obtainium atau dibagikan sebagai daftar Markdown.
                  </p>
                  <a href="#/koleksi" class="btn btn-sm" id="drawer-browse-collections">Jelajahi Koleksi Kurasi</a>
                </div>
              `
              : `
                <div>
                  ${savedApps
                    .map((app) => {
                      const st = getStatusMeta(app.status);
                      return `
                        <div class="saved-item">
                          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                            ${renderAppEmblem(app.slug, app.name)}
                            <div style="min-width:0;">
                              <a href="#/app/${escapeHtml(app.slug)}" class="app-name-link" style="font-size:14.5px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                ${escapeHtml(app.name)}
                              </a>
                              <div class="mono" style="font-size:11.5px;color:var(--ink-muted);">
                                ${escapeHtml(app.latestVersion)} · ${app.apkSizeMb} MB · <span style="color:var(--status-${st.tone}-fg);">${escapeHtml(st.shortLabel)}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            class="btn btn-sm btn-quiet"
                            data-remove-saved="${escapeHtml(app.slug)}"
                            aria-label="Hapus ${escapeHtml(app.name)} dari daftar pilihan"
                          >
                            ${icon('trash', 14)}
                          </button>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `
          }
        </div>

        ${
          savedApps.length > 0
            ? `
              <div class="drawer-foot">
                <button type="button" class="btn btn-primary" id="drawer-download-obtainium-btn" style="width:100%;">
                  ${icon('download', 15)}
                  <span>Unduh Obtainium JSON (${savedApps.length})</span>
                </button>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <button type="button" class="btn btn-sm" id="drawer-copy-markdown-btn">
                    ${icon('copy', 14)}
                    <span>Salin Markdown</span>
                  </button>
                  <button type="button" class="btn btn-sm" id="drawer-copy-urls-btn">
                    ${icon('copy', 14)}
                    <span>Salin URL Repo</span>
                  </button>
                </div>
                <button type="button" class="btn btn-sm btn-quiet" id="drawer-clear-all-btn" style="color:var(--status-archived-fg);">
                  Kosongkan Daftar Pilihan
                </button>
              </div>
            `
            : ''
        }
      </aside>
    </div>
  `;
}
