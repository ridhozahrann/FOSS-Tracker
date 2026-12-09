import { CATEGORIES } from '../data/apps.js';
import { escapeHtml } from '../lib/dom.js';
import { icon } from '../components/icons.js';

export function renderSubmitView(submitState, submissionsLog, reportsLog) {
  const validation = submitState.validation;
  const canSubmit = Boolean(validation && validation.ok);

  const issuePrefillUrl =
    validation && validation.repo
      ? `https://github.com/ridhozahrann/FOSS-Tracker/issues/new?title=${encodeURIComponent(
          `[Pengajuan Aplikasi] ${validation.repo}`
        )}&body=${encodeURIComponent(
          `Repository: https://github.com/${validation.repo}\nKategori: ${submitState.category}\nAlternatif dari: ${submitState.alternatives}\nRingkasan: ${submitState.summary}\nCatatan: ${submitState.notes}`
        )}`
      : 'https://github.com/ridhozahrann/FOSS-Tracker/issues/new';

  return `
    <div class="container page-main" id="main-content">
      <section class="command-strip">
        <div class="command-top" style="margin-bottom:0;">
          <div>
            <h1 class="page-title">Ajukan Repository &amp; Koreksi Data</h1>
            <p class="page-subtitle">
              Bantu menjaga kualitas direktori: sistem menjalankan 5 pemeriksaan awal untuk menolak <em>library</em>/SDK dan memastikan proyek benar-benar ditujukan bagi pengguna Android.
            </p>
          </div>
          <a href="#/" class="btn btn-sm">
            ${icon('arrowLeft', 14)}
            <span>Kembali ke Direktori</span>
          </a>
        </div>
      </section>

      <div class="form-grid">
        <section class="panel" aria-labelledby="submit-form-title">
          <h2 id="submit-form-title" class="panel-title">Form Pengajuan Repository GitHub</h2>

          <div style="margin-bottom:14px;">
            <div style="font-size:12px;font-weight:600;color:var(--ink-muted);margin-bottom:6px;">Coba uji validasi otomatis dengan contoh:</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              <button type="button" class="intent-chip" id="preset-valid-btn" data-submit-preset="https://github.com/futo-org/grayjay-android">
                Contoh Repo Valid (Grayjay)
              </button>
              <button type="button" class="intent-chip" id="preset-library-btn" data-submit-preset="https://github.com/square/retrofit">
                Contoh Library / SDK (Ditolak)
              </button>
              <button type="button" class="intent-chip" id="preset-dup-btn" data-submit-preset="https://github.com/TeamNewPipe/NewPipe">
                Contoh Duplikat (NewPipe)
              </button>
            </div>
          </div>

          <form id="submit-repo-form">
            <div class="field">
              <label for="submit-repo-url">URL atau Slug Repository GitHub</label>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <input
                  id="submit-repo-url"
                  class="input"
                  style="flex:1;min-width:220px;"
                  type="text"
                  value="${escapeHtml(submitState.repoInput)}"
                  placeholder="https://github.com/pemilik/aplikasi-android"
                  required
                />
                <button
                  type="button"
                  class="btn"
                  id="run-validation-btn"
                  ${submitState.validating ? 'disabled' : ''}
                >
                  ${icon('shield', 15)}
                  <span>${submitState.validating ? 'Memeriksa...' : 'Validasi Otomatis'}</span>
                </button>
              </div>
              <p class="field-hint">
                Pengecekan memanggil API publik GitHub secara langsung (tanpa login) dengan fallback simulasi untuk contoh uji.
              </p>
            </div>

            <div class="field">
              <label for="submit-category">Kategori Kebutuhan Harian</label>
              <select id="submit-category" class="filter-select">
                ${CATEGORIES.map(
                  (c) =>
                    `<option value="${c.id}" ${submitState.category === c.id ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
                ).join('')}
              </select>
            </div>

            <div class="field">
              <label for="submit-alternatives">Alternatif Aplikasi Populer (opsional)</label>
              <input
                id="submit-alternatives"
                class="input"
                type="text"
                value="${escapeHtml(submitState.alternatives)}"
                placeholder="Misal: YouTube, CamScanner, Google Photos"
              />
            </div>

            <div class="field">
              <label for="submit-summary">Ringkasan Fungsi (bahasa sederhana untuk pengguna harian)</label>
              <textarea
                id="submit-summary"
                class="textarea"
                rows="3"
                placeholder="Jelaskan dalam 1–2 kalimat apa kegunaan utama aplikasi ini tanpa jargon teknis..."
                required
              >${escapeHtml(submitState.summary)}</textarea>
            </div>

            <div class="field">
              <label for="submit-notes">Catatan Penting Sebelum Pasang (opsional)</label>
              <input
                id="submit-notes"
                class="input"
                type="text"
                value="${escapeHtml(submitState.notes)}"
                placeholder="Misal: Pilih APK arm64-v8a atau tersedia juga di F-Droid"
              />
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:6px;">
              <button
                type="submit"
                class="btn btn-primary"
                id="submit-entry-btn"
                ${canSubmit ? '' : 'disabled'}
              >
                ${icon('plus', 15)}
                <span>Simpan Pengajuan Lokal</span>
              </button>
              <a
                href="${escapeHtml(issuePrefillUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn"
              >
                <span>Kirim via GitHub Issue</span>
                ${icon('external', 14)}
              </a>
            </div>
            ${
              !canSubmit
                ? `<p class="field-hint" style="margin-top:8px;">Jalankan <strong>Validasi Otomatis</strong> hingga seluruh syarat wajib lolos sebelum menyimpan pengajuan.</p>`
                : ''
            }
          </form>
        </section>

        <div>
          <section class="panel" aria-labelledby="validation-panel-title">
            <h2 id="validation-panel-title" class="panel-title">Panel Validasi Otomatis</h2>

            ${
              !validation
                ? `
                  <p style="margin:0;font-size:13.5px;color:var(--ink-secondary);">
                    Masukkan URL repository lalu klik <strong>Validasi Otomatis</strong> atau pilih salah satu tombol contoh untuk melihat cara penyaringan otomatis bekerja.
                  </p>
                `
                : `
                  <div style="margin-bottom:12px;">
                    ${validation.checks
                      .map((chk) => {
                        const iconName =
                          chk.status === 'pass' ? 'check' : chk.status === 'warn' ? 'alert' : 'close';
                        return `
                          <div class="check-step check-step-${chk.status}">
                            <span style="flex-shrink:0;margin-top:2px;">${icon(iconName, 15)}</span>
                            <div style="min-width:0;">
                              <div style="font-size:13px;font-weight:700;">${escapeHtml(chk.label)}</div>
                              <div style="font-size:12.5px;opacity:0.92;">${escapeHtml(chk.detail)}</div>
                            </div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>

                  ${
                    validation.metadata
                      ? `
                        <div style="padding:12px;border-radius:var(--radius-sm);background:var(--bg-subtle);font-size:12.5px;">
                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                            <strong class="mono">${escapeHtml(validation.metadata.repo)}</strong>
                            <span class="tag">${escapeHtml(validation.metadata.sourceMode === 'live' ? 'Live GitHub API' : 'Simulasi Uji')}</span>
                          </div>
                          <div style="color:var(--ink-secondary);margin-bottom:6px;">
                            ${escapeHtml(validation.metadata.description || 'Tanpa deskripsi')}
                          </div>
                          <div class="mono" style="font-size:11.5px;color:var(--ink-muted);">
                            Bahasa: ${escapeHtml(validation.metadata.language || '—')} · Lisensi: ${escapeHtml(validation.metadata.license)} · Push: ${escapeHtml(validation.metadata.pushedAt || '—')}
                          </div>
                        </div>
                      `
                      : ''
                  }
                `
            }
          </section>

          <section class="panel" aria-labelledby="community-log-title">
            <h2 id="community-log-title" class="panel-title">Log Pengajuan &amp; Laporan Lokal</h2>
            <p style="margin:0 0 12px;font-size:12.5px;color:var(--ink-muted);">
              Disimpan lokal di peramban Anda sebagai antrean kurasi dan referensi untuk dikirim ke repository proyek.
            </p>

            ${
              submissionsLog.length === 0 && reportsLog.length === 0
                ? `<div style="font-size:13px;color:var(--ink-secondary);">Belum ada pengajuan atau laporan data yang dicatat di sesi ini.</div>`
                : `
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${submissionsLog
                      .map(
                        (s) => `
                          <div style="padding:10px;border:1px solid var(--border-hairline);border-radius:var(--radius-sm);background:var(--bg-canvas);">
                            <div style="display:flex;justify-content:space-between;gap:8px;">
                              <strong class="mono" style="font-size:12.5px;">${escapeHtml(s.repo)}</strong>
                              <span class="tag tag-apk">Pengajuan</span>
                            </div>
                            <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px;">${escapeHtml(s.summary)}</div>
                            <div class="mono" style="font-size:11px;color:var(--ink-muted);margin-top:4px;">Dicatat ${escapeHtml(s.createdAt)}</div>
                          </div>
                        `
                      )
                      .join('')}
                    ${reportsLog
                      .map(
                        (r) => `
                          <div style="padding:10px;border:1px solid var(--border-hairline);border-radius:var(--radius-sm);background:var(--bg-canvas);">
                            <div style="display:flex;justify-content:space-between;gap:8px;">
                              <strong style="font-size:12.5px;">${escapeHtml(r.appName || r.slug)}</strong>
                              <span class="tag" style="background:var(--status-slow-bg);color:var(--status-slow-fg);">Koreksi Data</span>
                            </div>
                            <div style="font-size:12.5px;color:var(--ink-primary);margin-top:3px;">${escapeHtml(r.reason)}</div>
                            <div style="font-size:12px;color:var(--ink-secondary);margin-top:2px;">${escapeHtml(r.notes)}</div>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                `
            }
          </section>
        </div>
      </div>
    </div>
  `;
}
