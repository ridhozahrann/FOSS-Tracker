import { CATEGORIES } from '../data/apps.js';
import {
  formatAndroidSdk,
  getAllApps,
  getAntiFeatureMeta,
  getAppBySlug,
  getReferenceDate,
  hasWideLoaded,
} from '../lib/catalog.js';
import { escapeHtml } from '../lib/dom.js';
import {
  computeHealthScore,
  formatIsoDateId,
  formatRelativeDate,
  formatStarsCompact,
  getStatusMeta,
} from '../lib/health.js';
import {
  buildObtainiumSingleConfig,
  getObtainiumDeepLink,
  getReleasesUrl,
  getSourceUrl,
} from '../lib/obtainium.js';
import { renderAppEmblem } from '../components/appIcons.js';
import { icon } from '../components/icons.js';
import { renderScreenshotGallery } from '../components/screenPreviews.js';

const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c.label]));

export function renderDetailView(slug, detailState, savedSlugs, liveMeta) {
  const app = getAppBySlug(slug);
  if (!app) {
    if (!hasWideLoaded() && String(slug || '').startsWith('pkg-')) {
      return `
        <div class="container page-main" id="main-content">
          <div class="empty-state">
            <p style="margin:0 0 8px;font-weight:600;">Memuat detail aplikasi dari indeks F-Droid / IzzyOnDroid...</p>
            <p class="mono" style="margin:0;font-size:12px;color:var(--ink-muted);">${escapeHtml(slug)}</p>
          </div>
        </div>
      `;
    }
    return `
      <div class="container page-main" id="main-content">
        <div class="empty-state">
          <h1 class="page-title">Aplikasi Tidak Ditemukan</h1>
          <p style="color:var(--ink-secondary);margin-bottom:18px;">
            Entri dengan slug <code>${escapeHtml(slug)}</code> belum tersedia di direktori.
          </p>
          <a href="#/" class="btn btn-primary">Kembali ke Direktori</a>
        </div>
      </div>
    `;
  }

  const refDate = getReferenceDate();
  const statusMeta = getStatusMeta(app.status);
  const score = computeHealthScore(app, refDate);
  const isSaved = savedSlugs.includes(app.slug);
  const successor = app.successorSlug ? getAppBySlug(app.successorSlug) : null;
  const catLabel = CATEGORY_MAP.get(app.category) || app.category;
  const maxBar = Math.max(1, ...(app.activitySeries || [1]));
  const sourceUrl = getSourceUrl(app);
  const isGitHub = sourceUrl.includes('github.com') && Boolean(app.repo);

  const primaryDownloadUrl = app.apkDownloadUrl
    ? app.apkDownloadUrl
    : app.apkDirect
      ? getReleasesUrl(app)
      : app.fdroidUrl || app.izzyUrl || getReleasesUrl(app);
  const primaryDownloadLabel = app.apkDownloadUrl
    ? 'Unduh APK Langsung'
    : app.apkDirect
      ? 'Unduh APK Resmi'
      : 'Pasang via F-Droid';

  const obtainiumMode = detailState.obtainiumMode || 'url';
  const obtainiumValue =
    obtainiumMode === 'deeplink'
      ? getObtainiumDeepLink(app)
      : obtainiumMode === 'json'
        ? buildObtainiumSingleConfig(app)
        : sourceUrl;

  const reportIssueUrl = `https://github.com/ridhozahrann/FOSS-Tracker/issues/new?title=${encodeURIComponent(
    `[Laporan Data] ${app.name} (${app.packageId || app.repo})`
  )}&body=${encodeURIComponent(
    `Aplikasi: ${app.name}\nPaket/Repo: ${app.packageId || app.repo}\nJenis Masalah: \nKeterangan:\n`
  )}`;

  const antiFeatures = Array.isArray(app.antiFeatures) ? app.antiFeatures : [];

  return `
    <div class="container page-main" id="main-content">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Direktori</a>
        <span aria-hidden="true">/</span>
        <a href="#/" data-filter-from-detail="${escapeHtml(app.category)}">${escapeHtml(catLabel)}</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--ink-primary);font-weight:600;">${escapeHtml(app.name)}</span>
      </nav>

      <header class="detail-header">
        <div class="detail-identity">
          ${renderAppEmblem(app, true)}
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;">
              <h1 class="detail-title">${escapeHtml(app.name)}</h1>
              <span class="status-badge status-${statusMeta.tone}">
                <span class="status-dot" aria-hidden="true"></span>
                <span>${escapeHtml(statusMeta.label)}</span>
              </span>
              ${app.curated ? `<span class="tag tag-match">Pilihan Kurasi</span>` : `<span class="tag">Indeks Luas</span>`}
            </div>
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;margin-top:4px;font-size:13px;color:var(--ink-secondary);">
              <a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" class="mono" style="text-decoration:underline;text-underline-offset:3px;">
                ${escapeHtml(app.repo || app.packageId)}
              </a>
              ${app.packageId ? `<span class="mono" style="color:var(--ink-muted);">${escapeHtml(app.packageId)}</span>` : ''}
              <span class="mono">${escapeHtml(app.license)}</span>
              <span class="mono">~${app.apkSizeMb} MB</span>
              ${app.apkArchNote ? `<span>${escapeHtml(app.apkArchNote)}</span>` : ''}
            </div>
          </div>
        </div>

        <div class="detail-actions">
          <a
            href="${escapeHtml(primaryDownloadUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
            id="detail-primary-download"
          >
            ${icon('download', 15)}
            <span>${primaryDownloadLabel}</span>
            ${icon('external', 13)}
          </a>
          <button
            type="button"
            class="btn"
            id="detail-copy-obtainium-quick"
            data-copy-text="${escapeHtml(sourceUrl)}"
          >
            ${icon('copy', 15)}
            <span>Salin untuk Obtainium</span>
          </button>
          <button
            type="button"
            class="btn ${isSaved ? 'btn-primary' : ''}"
            id="detail-toggle-save"
            data-toggle-save="${escapeHtml(app.slug)}"
          >
            ${isSaved ? icon('bookmarkFilled', 15) : icon('bookmark', 15)}
            <span>${isSaved ? 'Tersimpan' : 'Simpan'}</span>
          </button>
        </div>
      </header>

      ${
        app.status === 'arsip'
          ? `
            <div class="alert-banner" role="alert">
              <div>
                <strong style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                  ${icon('alert', 16)}
                  <span>Proyek Ini Tidak Lagi Aktif / Diarsipkan</span>
                </strong>
                <div style="font-size:13.8px;">
                  ${escapeHtml(app.archivedReason || 'Repository sudah lama tidak merilis pembaruan dan berisiko tidak kompatibel dengan Android terbaru.')}
                </div>
              </div>
              ${
                successor
                  ? `
                    <a href="#/app/${escapeHtml(successor.slug)}" class="btn btn-sm btn-primary">
                      <span>Buka Penerus: ${escapeHtml(successor.name)}</span>
                      ${icon('arrowRight', 14)}
                    </a>
                  `
                  : ''
              }
            </div>
          `
          : ''
      }

      ${
        app.curated
          ? `
            <section class="summary-10s" aria-labelledby="summary-10s-title">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                <h2 id="summary-10s-title" class="section-eyebrow" style="margin:0;">Ringkasan 10 Detik</h2>
                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                  <span style="font-size:12px;color:var(--ink-muted);font-weight:600;">Alternatif dari:</span>
                  ${(app.alternatives || [])
                    .map(
                      (alt) => `
                        <button type="button" class="tag" data-search-alt="${escapeHtml(alt)}" title="Cari pengganti ${escapeHtml(alt)} di direktori">
                          ${escapeHtml(alt)}
                        </button>
                      `
                    )
                    .join('')}
                </div>
              </div>
              <div class="summary-grid">
                <div class="summary-block">
                  <h3>Fungsi Utama</h3>
                  <p>${escapeHtml(app.summary10s?.fungsi || app.tagline)}</p>
                </div>
                <div class="summary-block">
                  <h3>Cocok Untuk</h3>
                  <p>${escapeHtml(app.summary10s?.cocokUntuk || 'Pengguna Android harian')}</p>
                </div>
                <div class="summary-block">
                  <h3>Catatan Sebelum Pasang</h3>
                  <p>${escapeHtml(app.summary10s?.catatan || '-')}</p>
                </div>
              </div>
            </section>
          `
          : `
            <section class="summary-10s" aria-labelledby="summary-10s-title">
              <h2 id="summary-10s-title" class="section-eyebrow" style="margin-bottom:8px;">Ringkasan Proyek (${escapeHtml(app.dataSource)})</h2>
              <p style="margin:0 0 6px;font-weight:600;color:var(--ink-primary);">${escapeHtml(app.tagline)}</p>
              ${app.description ? `<p style="margin:0;font-size:13.8px;color:var(--ink-secondary);">${escapeHtml(app.description)}</p>` : ''}
            </section>
          `
      }

      <div class="detail-columns">
        <div>
          <section class="panel" aria-labelledby="preview-heading">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <h2 id="preview-heading" class="panel-title" style="margin:0;">Screenshot Antarmuka</h2>
              <span class="mono" style="font-size:11.5px;color:var(--ink-muted);">
                ${app.screenshots && app.screenshots.length > 0 ? `${app.screenshots.length} tangkapan layar` : 'Metadata publik'}
              </span>
            </div>
            ${renderScreenshotGallery(app, detailState.lightboxUrl)}
          </section>

          ${
            Array.isArray(app.features) && app.features.length > 0
              ? `
                <section class="panel" aria-labelledby="features-heading">
                  <h2 id="features-heading" class="panel-title">Fitur Utama</h2>
                  <ul class="feature-list">
                    ${app.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                  </ul>
                </section>
              `
              : ''
          }

          ${
            Array.isArray(app.releases) && app.releases.length > 0
              ? `
                <section class="panel" aria-labelledby="releases-heading">
                  <h2 id="releases-heading" class="panel-title">Riwayat Rilis &amp; Catatan Perubahan</h2>
                  <div>
                    ${app.releases
                      .map(
                        (rel) => `
                          <div class="release-item">
                            <div class="release-head">
                              <div style="display:flex;align-items:center;gap:8px;">
                                <span class="mono" style="font-weight:700;">${escapeHtml(rel.version)}</span>
                                <span class="tag mono">${rel.sizeMb} MB</span>
                              </div>
                              <span class="mono" style="font-size:12px;color:var(--ink-muted);">
                                ${escapeHtml(formatIsoDateId(rel.date))} (${escapeHtml(formatRelativeDate(rel.date, refDate))})
                              </span>
                            </div>
                            <ul class="release-notes">
                              ${(rel.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
                            </ul>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                </section>
              `
              : ''
          }

          <section class="panel" aria-labelledby="antifeature-heading">
            <h2 id="antifeature-heading" class="panel-title">Audit Privasi &amp; Anti-Features</h2>
            ${
              antiFeatures.length === 0
                ? `
                  <div style="display:flex;align-items:center;gap:8px;color:var(--status-active-fg);font-size:13.8px;font-weight:600;">
                    ${icon('check', 16)}
                    <span>Bersih — tidak ada catatan Anti-Features (tanpa iklan, tanpa pelacak, tanpa dependensi tertutup) pada indeks F-Droid / IzzyOnDroid.</span>
                  </div>
                `
                : `
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${antiFeatures
                      .map((af) => {
                        const info = getAntiFeatureMeta(af);
                        return `
                          <div style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--status-slow-bg);color:var(--status-slow-fg);font-size:13px;">
                            <strong>${escapeHtml(info.label)}</strong> <span class="mono">(${escapeHtml(af)})</span>
                            <div style="margin-top:2px;opacity:0.92;">${escapeHtml(info.detail)}</div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                `
            }
          </section>
        </div>

        <aside aria-label="Indikator Kesehatan dan Distribusi">
          <section class="panel">
            <h2 class="panel-title">Ringkasan Kesehatan Proyek</h2>
            <div class="health-score-row">
              <div>
                <div style="font-size:12px;color:var(--ink-muted);font-weight:600;">Indeks Kelayakan</div>
                <div style="font-size:12.5px;color:var(--ink-secondary);max-width:210px;">
                  ${escapeHtml(statusMeta.criterion)}
                </div>
              </div>
              <div style="text-align:right;">
                <div class="health-score-num" style="color:var(--status-${statusMeta.tone}-fg);">${score}<span style="font-size:13px;color:var(--ink-muted);">/100</span></div>
                ${app.recentMomentum ? `<div class="mono" style="font-size:11px;color:var(--ink-muted);">${escapeHtml(app.recentMomentum)}</div>` : ''}
              </div>
            </div>

            <div class="health-kv" style="margin-bottom:6px;">
              <span class="health-k">Rilis terbaru</span>
              <span class="health-v">${escapeHtml(app.latestVersion || '—')} · ${escapeHtml(formatIsoDateId(app.latestReleaseDate))}</span>
            </div>
            ${
              app.lastCommitDate
                ? `
                  <div class="health-kv" style="margin-bottom:6px;">
                    <span class="health-k">Aktivitas kode terakhir</span>
                    <span class="health-v">${escapeHtml(formatIsoDateId(app.lastCommitDate))} (${escapeHtml(formatRelativeDate(app.lastCommitDate, refDate))})</span>
                  </div>
                `
                : ''
            }
            ${
              app.minSdk || app.targetSdk
                ? `
                  <div class="health-kv" style="margin-bottom:6px;">
                    <span class="health-k">Kompatibilitas Android</span>
                    <span class="health-v">Min ${escapeHtml(formatAndroidSdk(app.minSdk))} · Target ${escapeHtml(formatAndroidSdk(app.targetSdk))}</span>
                  </div>
                `
                : ''
            }
            ${
              app.issueHealth
                ? `
                  <div class="health-kv" style="margin-bottom:6px;">
                    <span class="health-k">Issue terbuka / ditutup 90h</span>
                    <span class="health-v">${app.issueHealth.open ?? '—'} / ${app.issueHealth.closed90d ?? '—'}</span>
                  </div>
                `
                : ''
            }
            ${
              app.stars
                ? `
                  <div class="health-kv" style="margin-bottom:10px;">
                    <span class="health-k">GitHub Stars (referensi sekunder)</span>
                    <span class="health-v">${escapeHtml(formatStarsCompact(app.stars))}</span>
                  </div>
                `
                : ''
            }

            ${
              Array.isArray(app.activitySeries) && app.activitySeries.length > 0
                ? `
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-muted);">Ritme Pembaruan 12 Periode</div>
                    <div class="activity-bars" aria-hidden="true">
                      ${app.activitySeries
                        .map((val) => {
                          const pct = Math.max(8, Math.round((val / maxBar) * 100));
                          return `<span class="activity-bar ${val === 0 ? 'is-zero' : ''}" style="height:${val === 0 ? 10 : pct}%;"></span>`;
                        })
                        .join('')}
                    </div>
                  </div>
                `
                : ''
            }

            ${
              app.apkSha256
                ? `
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-muted);">SHA-256 APK Resmi</div>
                    <div class="copy-well">
                      <code title="${escapeHtml(app.apkSha256)}">${escapeHtml(app.apkSha256)}</code>
                      <button type="button" class="btn btn-sm" data-copy-text="${escapeHtml(app.apkSha256)}" aria-label="Salin checksum SHA-256">
                        ${icon('copy', 13)}
                      </button>
                    </div>
                  </div>
                `
                : ''
            }

            ${
              app.docsChecklist
                ? `
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-muted);">Kelengkapan Dokumentasi</div>
                    <div class="checklist">
                      <span class="check-pill">${app.docsChecklist.readme ? icon('check', 13) : icon('close', 13)} README jelas</span>
                      <span class="check-pill">${app.docsChecklist.licenseFile ? icon('check', 13) : icon('close', 13)} File Lisensi</span>
                      <span class="check-pill">${app.docsChecklist.changelog ? icon('check', 13) : icon('close', 13)} Changelog</span>
                      <span class="check-pill">${app.docsChecklist.reproducible ? icon('check', 13) : icon('close', 13)} Build Terverifikasi</span>
                    </div>
                  </div>
                `
                : ''
            }

            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-hairline);">
              <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px;">
                Sumber data: <strong>${escapeHtml(app.dataSource)}</strong>
              </div>
              ${
                isGitHub
                  ? `
                    <button
                      type="button"
                      class="btn btn-sm"
                      id="verify-live-github-btn"
                      data-verify-repo="${escapeHtml(app.repo)}"
                      style="width:100%;"
                      ${detailState.liveLoading ? 'disabled' : ''}
                    >
                      ${icon('refresh', 14)}
                      <span>${detailState.liveLoading ? 'Menghubungi GitHub API...' : 'Periksa Live GitHub API'}</span>
                    </button>
                  `
                  : ''
              }
              ${
                liveMeta
                  ? `
                    <div style="margin-top:10px;padding:10px;border-radius:var(--radius-sm);background:var(--accent-soft);font-size:12px;">
                      <strong style="color:var(--accent);display:block;margin-bottom:3px;">Data Live GitHub API</strong>
                      <div class="mono">Tag: ${escapeHtml(liveMeta.latestRelease?.tag || '—')} · Push: ${escapeHtml(liveMeta.pushedAt || '—')}</div>
                      <div>${liveMeta.latestRelease?.apkAsset ? `APK: ${escapeHtml(liveMeta.latestRelease.apkAsset.name)} (${liveMeta.latestRelease.apkAsset.sizeMb} MB)` : 'Tidak ada aset .apk pada rilis terbaru.'}</div>
                    </div>
                  `
                  : detailState.liveError
                    ? `
                      <div style="margin-top:10px;padding:9px;border-radius:var(--radius-sm);background:var(--status-slow-bg);color:var(--status-slow-fg);font-size:12px;">
                        ${escapeHtml(detailState.liveError)}
                      </div>
                    `
                    : ''
              }
            </div>
          </section>

          <section class="panel">
            <h2 class="panel-title">Kanal Distribusi &amp; Obtainium</h2>
            <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
              ${
                app.apkDownloadUrl
                  ? `
                    <a href="${escapeHtml(app.apkDownloadUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;">
                      <span>Unduh Berkas .apk (${app.apkSizeMb} MB)</span>
                      ${icon('download', 13)}
                    </a>
                  `
                  : ''
              }
              ${
                isGitHub
                  ? `
                    <a href="${escapeHtml(getReleasesUrl(app))}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;">
                      <span>GitHub Releases Resmi</span>
                      ${icon('external', 13)}
                    </a>
                  `
                  : ''
              }
              <a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;">
                <span>Kode Sumber Repository</span>
                ${icon('external', 13)}
              </a>
              ${
                app.fdroidUrl
                  ? `<a href="${escapeHtml(app.fdroidUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;"><span>Paket di F-Droid</span>${icon('external', 13)}</a>`
                  : ''
              }
              ${
                app.izzyUrl
                  ? `<a href="${escapeHtml(app.izzyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;"><span>Paket di IzzyOnDroid</span>${icon('external', 13)}</a>`
                  : ''
              }
            </div>

            <div style="font-size:12.5px;font-weight:600;margin-bottom:6px;">Salin untuk Pelacak Obtainium:</div>
            <div class="segmented" style="width:100%;">
              <button type="button" class="segmented-btn ${obtainiumMode === 'url' ? 'is-active' : ''}" data-obtainium-mode="url" style="flex:1;">URL Repo</button>
              <button type="button" class="segmented-btn ${obtainiumMode === 'deeplink' ? 'is-active' : ''}" data-obtainium-mode="deeplink" style="flex:1;">Deep Link</button>
              <button type="button" class="segmented-btn ${obtainiumMode === 'json' ? 'is-active' : ''}" data-obtainium-mode="json" style="flex:1;">JSON</button>
            </div>
            <div class="copy-well">
              <code title="${escapeHtml(obtainiumValue)}">${escapeHtml(obtainiumMode === 'json' ? obtainiumValue.replace(/\s+/g, ' ') : obtainiumValue)}</code>
              <button type="button" class="btn btn-sm" id="copy-obtainium-mode-btn" data-copy-text="${escapeHtml(obtainiumValue)}">
                ${icon('copy', 13)}
                <span>Salin</span>
              </button>
            </div>
          </section>

          <section class="panel">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h2 class="panel-title" style="margin:0;font-size:1.1rem;">Laporkan Data Usang</h2>
              <button type="button" class="btn btn-sm" id="toggle-report-form-btn">
                ${icon('flag', 13)}
                <span>${detailState.reportOpen ? 'Tutup' : 'Laporkan'}</span>
              </button>
            </div>
            <p style="font-size:12.5px;color:var(--ink-secondary);margin:8px 0 0;">
              Tautan rilis rusak, proyek berubah status jadi arsip, atau ukuran APK berubah?
            </p>

            ${
              detailState.reportOpen
                ? `
                  <form id="issue-report-form" data-report-slug="${escapeHtml(app.slug)}" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div class="field">
                      <label for="report-reason">Jenis Koreksi</label>
                      <select id="report-reason" class="filter-select" required>
                        <option value="Tautan rilis / APK rusak">Tautan rilis / APK rusak</option>
                        <option value="Proyek sudah tidak aktif / diarsipkan">Proyek sudah tidak aktif / diarsipkan</option>
                        <option value="Informasi versi atau lisensi usang">Informasi versi atau lisensi usang</option>
                        <option value="Tersedia kanal F-Droid / IzzyOnDroid baru">Tersedia kanal F-Droid / IzzyOnDroid baru</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="report-notes">Catatan Singkat</label>
                      <textarea id="report-notes" class="textarea" rows="3" placeholder="Jelaskan temuan atau tautan koreksi..." required></textarea>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <button type="submit" class="btn btn-sm btn-primary">Simpan Laporan Lokal</button>
                      <a href="${escapeHtml(reportIssueUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">
                        <span>Buka GitHub Issue</span>
                        ${icon('external', 13)}
                      </a>
                    </div>
                  </form>
                `
                : ''
            }
          </section>
        </aside>
      </div>
    </div>
  `;
}
