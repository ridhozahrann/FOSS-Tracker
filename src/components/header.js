import { icon, renderMastheadLogo } from './icons.js';

export function renderHeader({ routeName, savedCount, theme }) {
  const isDark = theme === 'dark';
  const navCurrent = (key) => (routeName === key ? 'aria-current="page"' : '');

  return `
    <a class="skip-link" href="#main-content">Lewati ke konten utama</a>
    <header class="masthead">
      <div class="container masthead-inner">
        <a href="#/" class="brand-mark" id="brand-home-link">
          ${renderMastheadLogo()}
          <span class="brand-title">FOSS Tracker</span>
          <span class="brand-sub">Direktori Android Open-Source</span>
        </a>

        <nav class="nav-links" aria-label="Navigasi Utama">
          <a href="#/" class="nav-link" id="nav-directory" ${navCurrent('directory')}>Direktori</a>
          <a href="#/koleksi" class="nav-link" id="nav-collections" ${navCurrent('collections')}>Koleksi Kurasi</a>
          <a href="#/ajukan" class="nav-link" id="nav-submit" ${navCurrent('submit')}>Ajukan Repo</a>
        </nav>

        <div class="masthead-actions">
          <button
            type="button"
            class="btn btn-sm"
            id="open-saved-drawer-btn"
            aria-label="Buka Daftar Pilihan (${savedCount} aplikasi tersimpan)"
          >
            ${icon('bookmark', 15)}
            <span>Daftar Pilihan</span>
            <span class="count-tag" id="saved-count-badge">${savedCount}</span>
          </button>

          <button
            type="button"
            class="btn btn-sm btn-icon"
            id="theme-toggle-btn"
            aria-label="${isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}"
            title="${isDark ? 'Ubah ke Terang' : 'Ubah ke Gelap'}"
          >
            ${isDark ? icon('sun', 16) : icon('moon', 16)}
          </button>
        </div>
      </div>
    </header>
  `;
}
