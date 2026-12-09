import { escapeHtml } from '../lib/dom.js';

const EMBLEM_STYLES = {
  newpipe: { bg: '#F4E4E2', fg: '#A33327', shape: '<polygon points="10,8 21,14 10,20" fill="currentColor"/><circle cx="14" cy="14" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' },
  seal: { bg: '#E3ECEF', fg: '#1D546B', shape: '<path d="M14 5v11M9 12l5 5 5-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="6" y="19" width="16" height="3" rx="1.5" fill="currentColor"/>' },
  obtainium: { bg: '#E2EFE7', fg: '#1B5E3F', shape: '<rect x="6" y="6" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 10v8M10.5 14.5 14 18l3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  localsend: { bg: '#E1ECEB', fg: '#155C55', shape: '<circle cx="14" cy="14" r="3" fill="currentColor"/><circle cx="14" cy="14" r="7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M14 4v3M14 21v3M4 14h3M21 14h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  'aegis-authenticator': { bg: '#E4ECE6', fg: '#1E5638', shape: '<path d="M14 4l8 3.2v5.8c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V7.2L14 4z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="13" r="2.2" fill="currentColor"/><path d="M14 15.2v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  'fossify-gallery': { bg: '#F4EAE0', fg: '#8F4D13', shape: '<rect x="5" y="6" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="10.5" cy="11.5" r="1.8" fill="currentColor"/><path d="M6.5 20l5-5.5 3.5 3.5 3-3 3.5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' },
  'fossify-file-manager': { bg: '#F5ECE0', fg: '#8A5214', shape: '<path d="M4.5 8.5a2 2 0 0 1 2-2H11l2 2.2h8.5a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V8.5z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 14.5h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  'oss-document-scanner': { bg: '#EAE8E1', fg: '#3E3A32', shape: '<rect x="7" y="4.5" width="14" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 14h19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 9.5h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' },
  'image-toolbox': { bg: '#E3EAF4', fg: '#234978', shape: '<rect x="5" y="5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="15" y="15" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15 7h5v5M13 21H8v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  'breezy-weather': { bg: '#F7ECD9', fg: '#965A12', shape: '<circle cx="11.5" cy="11.5" r="4" fill="currentColor"/><path d="M10 19.5h9a3.2 3.2 0 0 0 .4-6.35A4.6 4.6 0 0 0 10.5 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' },
  'organic-maps': { bg: '#E3EFE4', fg: '#205D31', shape: '<path d="M14 23s6.5-5.8 6.5-11.2a6.5 6.5 0 1 0-13 0C7.5 17.2 14 23 14 23z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="11.5" r="2.2" fill="currentColor"/>' },
  antennapod: { bg: '#E4EAF2', fg: '#244A73', shape: '<circle cx="14" cy="14" r="2.5" fill="currentColor"/><path d="M9.5 18.5a6.5 6.5 0 1 1 9 0M6.5 21.2a10.5 10.5 0 1 1 15 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  auxio: { bg: '#EAE6DF', fg: '#4B3E2F', shape: '<path d="M11 19V7.5l10-2V17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.5" cy="19" r="2.5" fill="currentColor"/><circle cx="18.5" cy="17" r="2.5" fill="currentColor"/>' },
  cromite: { bg: '#E2E9F2', fg: '#224973', shape: '<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="14" cy="14" r="3.5" fill="currentColor"/><path d="M14 5v5.5M6.2 18.5l4.8-2.8M21.8 18.5L17 15.7" stroke="currentColor" stroke-width="1.6"/>' },
  rethinkdns: { bg: '#E3ECEA', fg: '#1D554E', shape: '<rect x="5" y="5" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9 11h10M9 15h6M9 19h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' },
  'syncthing-fork': { bg: '#E2ECF5', fg: '#1F4E7A', shape: '<circle cx="8" cy="14" r="2.5" fill="currentColor"/><circle cx="19" cy="8.5" r="2.5" fill="currentColor"/><circle cx="19" cy="19.5" r="2.5" fill="currentColor"/><path d="M10.2 12.8 16.8 9.6M10.2 15.2 16.8 18.4" stroke="currentColor" stroke-width="1.8"/>' },
  'thunderbird-android': { bg: '#E1EAF4', fg: '#1D4978', shape: '<rect x="4.5" y="7" width="19" height="14" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M5.5 8.5 14 15l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>' },
  markor: { bg: '#EFECE3', fg: '#3F3B33', shape: '<rect x="6" y="5" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9.5 10h9M9.5 14h9M9.5 18h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  saber: { bg: '#EAE6DF', fg: '#4A3F32', shape: '<path d="M18.5 5.5 22.5 9.5 10.5 21.5H6.5v-4L18.5 5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M16 8l4 4" stroke="currentColor" stroke-width="1.7"/>' },
  ankidroid: { bg: '#E3ECF5', fg: '#23517C', shape: '<rect x="5" y="7" width="14" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 4.5h11a2 2 0 0 1 2 2V20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 11l1 2.5 2.5.3-1.9 1.7.5 2.5-2.1-1.3-2.1 1.3.5-2.5-1.9-1.7 2.5-.3z" fill="currentColor"/>' },
  heliboard: { bg: '#E5EDE7', fg: '#1D593C', shape: '<rect x="4" y="7.5" width="20" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M7.5 11.5h2M11.5 11.5h2M15.5 11.5h2M19.5 11.5h1M9 16.5h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  kvaesitso: { bg: '#EAE7E0', fg: '#35322C', shape: '<circle cx="12.5" cy="12.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M17 17l5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' },
  netguard: { bg: '#F4EAE0', fg: '#8B5013', shape: '<path d="M14 4.5l7.5 3v5.5c0 4.8-3.2 8.8-7.5 10.5-4.3-1.7-7.5-5.7-7.5-10.5V7.5l7.5-3z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M10.5 10.5l7 7M17.5 10.5l-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  'vinyl-music-player': { bg: '#F3ECE2', fg: '#784A1A', shape: '<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="14" cy="14" r="2.5" fill="currentColor"/><circle cx="14" cy="14" r="5.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>' },
  openboard: { bg: '#F3E3E1', fg: '#8F3126', shape: '<rect x="4" y="7.5" width="20" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="3 2"/><path d="M9 16.5h10M10 11.5h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  bromite: { bg: '#F3E3E1', fg: '#8F3126', shape: '<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="4 2"/><path d="M10 10l8 8M18 10l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
  'syncthing-official': { bg: '#F3E3E1', fg: '#8F3126', shape: '<circle cx="8" cy="14" r="2.2" fill="currentColor"/><circle cx="19" cy="8.5" r="2.2" fill="currentColor"/><circle cx="19" cy="19.5" r="2.2" fill="currentColor"/><path d="M10 13l7-3.5M10 15l7 3.5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/>' },
};

export function renderAppEmblem(slugOrApp, nameArg, large = false, iconUrlArg = null) {
  const isObj = typeof slugOrApp === 'object' && slugOrApp !== null;
  const slug = isObj ? slugOrApp.slug : slugOrApp;
  const name = isObj ? slugOrApp.name : nameArg;
  const isLarge = isObj ? Boolean(nameArg) : large;
  const iconUrl = isObj ? slugOrApp.iconUrl : iconUrlArg;

  const style = EMBLEM_STYLES[slug] || {
    bg: '#EAE6DC',
    fg: '#171614',
    shape: `<text x="14" y="18" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="currentColor">${escapeHtml(String(name || '?').slice(0, 2).toUpperCase())}</text>`,
  };
  const cls = isLarge ? 'app-emblem app-emblem-lg' : 'app-emblem';

  return `
    <div class="${cls}" style="background:${style.bg};color:${style.fg};" aria-hidden="true">
      <svg viewBox="0 0 28 28" width="100%" height="100%">
        ${style.shape}
      </svg>
      ${
        iconUrl
          ? `<img class="app-emblem-img" src="${escapeHtml(iconUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" />`
          : ''
      }
    </div>
  `;
}
