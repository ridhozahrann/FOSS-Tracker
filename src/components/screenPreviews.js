import { escapeHtml } from '../lib/dom.js';
import { getRepoUrl } from '../lib/obtainium.js';
import { icon } from './icons.js';

export function renderScreenshotGallery(app, lightboxUrl = null) {
  const shots = Array.isArray(app.screenshots) ? app.screenshots : [];

  if (shots.length === 0) {
    return `
      <div class="screenshot-empty">
        <p style="margin:0 0 6px;font-weight:600;color:var(--ink-primary);">
          Screenshot tidak tersedia di metadata publik repository.
        </p>
        <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">
          Repository resmi <span class="mono">${escapeHtml(app.repo)}</span> tidak menyertakan berkas pratinjau antarmuka pada metadata Fastlane atau README-nya.
        </p>
        <a href="${escapeHtml(getRepoUrl(app.repo))}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">
          <span>Lihat Repository Resmi</span>
          ${icon('external', 13)}
        </a>
      </div>
    `;
  }

  return `
    <div class="screenshot-strip" role="region" aria-label="Galeri screenshot resmi ${escapeHtml(app.name)}">
      ${shots
        .map(
          (url, idx) => `
            <button
              type="button"
              class="screenshot-thumb-btn"
              data-open-lightbox="${escapeHtml(url)}"
              aria-label="Perbesar screenshot ${idx + 1} dari ${escapeHtml(app.name)}"
            >
              <img
                src="${escapeHtml(url)}"
                alt="Screenshot antarmuka ${escapeHtml(app.name)} #${idx + 1}"
                class="screenshot-thumb-img"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                onerror="this.closest('button').remove()"
              />
            </button>
          `
        )
        .join('')}
    </div>
    <div class="screenshot-caption">
      <span>Screenshot resmi dari repository <a href="${escapeHtml(getRepoUrl(app.repo))}" target="_blank" rel="noopener noreferrer" class="mono" style="text-decoration:underline;">${escapeHtml(app.repo)}</a></span>
      <span>Klik gambar untuk memperbesar</span>
    </div>
    ${
      lightboxUrl
        ? `
          <div class="lightbox-backdrop" id="screenshot-lightbox" role="dialog" aria-modal="true" aria-label="Pratinjau screenshot ukuran penuh">
            <div class="lightbox-inner">
              <button type="button" class="btn btn-icon lightbox-close" id="close-lightbox-btn" aria-label="Tutup pratinjau">
                ${icon('close', 18)}
              </button>
              <img src="${escapeHtml(lightboxUrl)}" alt="Pratinjau ukuran penuh ${escapeHtml(app.name)}" class="lightbox-img" referrerpolicy="no-referrer" />
            </div>
          </div>
        `
        : ''
    }
  `;
}
