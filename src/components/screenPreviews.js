import { escapeHtml } from '../lib/dom.js';

export function renderScreenPreview(app, tabIndex = 0) {
  const tabTitle = (app.previewTabs && app.previewTabs[tabIndex]) || 'Pratinjau';
  const archetype = app.previewArchetype || 'files';
  const body = buildArchetypeSvg(app, archetype, tabIndex);

  return `
    <div class="phone-stage">
      <div class="phone-frame" role="img" aria-label="Ilustrasi antarmuka ${escapeHtml(app.name)} — tab ${escapeHtml(tabTitle)}">
        <div class="phone-notch">
          <span>09:41</span>
          <span>${escapeHtml(app.latestVersion)}</span>
        </div>
        ${body}
      </div>
    </div>
  `;
}

function buildArchetypeSvg(app, archetype, tabIndex) {
  const appName = escapeHtml(app.name);
  const tabName = escapeHtml((app.previewTabs && app.previewTabs[tabIndex]) || 'Utama');

  switch (archetype) {
    case 'vault':
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="46" fill="var(--bg-subtle)"/>
          <text x="16" y="28" font-size="13" font-weight="700" fill="currentColor">${appName}</text>
          <text x="244" y="28" text-anchor="end" font-size="10" font-family="monospace" fill="var(--accent)">${tabName}</text>
          ${[0, 1, 2, 3].map((i) => {
            const y = 62 + i * 68;
            const issuers = ['GitHub.com', 'Proton Mail', 'Nextcloud', 'Bitwarden'];
            const codes = ['482 910', '731 044', '195 628', '804 371'];
            return `
              <rect x="14" y="${y}" width="232" height="56" rx="8" fill="var(--bg-canvas)" stroke="var(--border-hairline)"/>
              <text x="26" y="${y + 21}" font-size="10.5" font-weight="600" fill="var(--ink-secondary)">${issuers[(i + tabIndex) % 4]}</text>
              <text x="26" y="${y + 42}" font-size="17" font-weight="700" font-family="monospace" fill="var(--accent)">${codes[(i + tabIndex) % 4]}</text>
              <circle cx="222" cy="${y + 28}" r="10" fill="none" stroke="var(--border-medium)" stroke-width="2.5"/>
              <path d="M222 ${y + 18} A10 10 0 0 1 231 ${y + 32}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
            `;
          }).join('')}
        </svg>
      `;

    case 'media':
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="44" fill="var(--bg-subtle)"/>
          <text x="16" y="27" font-size="13" font-weight="700" fill="currentColor">${appName}</text>
          <text x="244" y="27" text-anchor="end" font-size="10" font-family="monospace" fill="var(--accent)">${tabName}</text>
          <rect x="14" y="56" width="232" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--border-hairline)"/>
          <circle cx="130" cy="117" r="22" fill="var(--accent)"/>
          <polygon points="124,107 142,117 124,127" fill="var(--accent-ink-on)"/>
          <rect x="14" y="190" width="168" height="10" rx="3" fill="var(--ink-primary)" opacity="0.8"/>
          <rect x="14" y="207" width="112" height="8" rx="3" fill="var(--ink-muted)" opacity="0.5"/>
          <rect x="14" y="226" width="232" height="4" rx="2" fill="var(--bg-subtle)"/>
          <rect x="14" y="226" width="${95 + tabIndex * 45}" height="4" rx="2" fill="var(--accent)"/>
          ${[0, 1].map((i) => {
            const y = 248 + i * 50;
            return `
              <rect x="14" y="${y}" width="232" height="42" rx="6" fill="var(--bg-canvas)" stroke="var(--border-hairline)"/>
              <rect x="24" y="${y + 9}" width="32" height="24" rx="4" fill="var(--bg-subtle)"/>
              <rect x="66" y="${y + 11}" width="120" height="8" rx="2" fill="var(--ink-secondary)" opacity="0.7"/>
              <rect x="66" y="${y + 24}" width="78" height="6" rx="2" fill="var(--ink-muted)" opacity="0.45"/>
            `;
          }).join('')}
        </svg>
      `;

    case 'transfer':
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="44" fill="var(--bg-subtle)"/>
          <text x="16" y="27" font-size="13" font-weight="700" fill="currentColor">${appName}</text>
          <text x="244" y="27" text-anchor="end" font-size="10" font-family="monospace" fill="var(--accent)">Wi-Fi Lokal</text>
          <circle cx="130" cy="126" r="46" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <circle cx="130" cy="126" r="24" fill="var(--accent)"/>
          <text x="130" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink-on)">${tabName.slice(0, 10)}</text>
          <text x="130" y="192" text-anchor="middle" font-size="11" fill="var(--ink-secondary)">2 perangkat ditemukan di jaringan</text>
          ${['Laptop Linux (192.168.1.14)', 'Pixel 7a — Ruang Kerja'].map((dev, i) => {
            const y = 216 + i * 62;
            return `
              <rect x="14" y="${y}" width="232" height="50" rx="8" fill="var(--bg-canvas)" stroke="var(--border-hairline)"/>
              <text x="28" y="${y + 22}" font-size="11.5" font-weight="600" fill="currentColor">${dev}</text>
              <text x="28" y="${y + 38}" font-size="10" font-family="monospace" fill="var(--accent)">Siap terima · HTTPS lokal</text>
            `;
          }).join('')}
        </svg>
      `;

    case 'scanner':
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="44" fill="var(--bg-subtle)"/>
          <text x="16" y="27" font-size="13" font-weight="700" fill="currentColor">${appName}</text>
          <text x="244" y="27" text-anchor="end" font-size="10" font-family="monospace" fill="var(--accent)">${tabName}</text>
          <rect x="26" y="60" width="208" height="214" rx="6" fill="var(--bg-canvas)" stroke="var(--border-medium)"/>
          <path d="M36 74h18M36 74v18M224 74h-18M224 74v18M36 260h18M36 260v-18M224 260h-18M224 260v-18" stroke="var(--accent)" stroke-width="2.5" fill="none"/>
          <rect x="50" y="96" width="132" height="9" rx="2" fill="var(--ink-primary)" opacity="0.75"/>
          <rect x="50" y="116" width="156" height="7" rx="2" fill="var(--ink-muted)" opacity="0.5"/>
          <rect x="50" y="132" width="144" height="7" rx="2" fill="var(--ink-muted)" opacity="0.5"/>
          <rect x="50" y="148" width="120" height="7" rx="2" fill="var(--ink-muted)" opacity="0.5"/>
          <rect x="50" y="176" width="160" height="48" rx="4" fill="var(--bg-subtle)"/>
          <rect x="14" y="290" width="232" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="26" y="313" font-size="11" font-weight="700" fill="var(--accent)">PDF Luring · 420 KB</text>
          <text x="26" y="330" font-size="10" fill="var(--ink-secondary)">Diproses lokal tanpa unggah ke server</text>
        </svg>
      `;

    case 'maps':
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="360" fill="var(--bg-canvas)"/>
          <path d="M-10 90 L270 150 M40 -10 L110 370 M180 -10 L145 370 M-10 245 L270 210" stroke="var(--border-medium)" stroke-width="5" fill="none"/>
          <path d="M72 280 L94 176 L156 126" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <circle cx="156" cy="126" r="8" fill="var(--accent)"/>
          <rect x="14" y="14" width="232" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="26" y="37" font-size="11.5" fill="var(--ink-secondary)">Peta Luring · ${tabName}</text>
          <rect x="14" y="286" width="232" height="58" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="26" y="310" font-size="12" font-weight="700" fill="currentColor">12 mnt · 3,8 km</text>
          <text x="26" y="328" font-size="10.5" fill="var(--accent)">Navigasi OpenStreetMap 100% offline</text>
        </svg>
      `;

    case 'weather':
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="44" fill="var(--bg-subtle)"/>
          <text x="16" y="27" font-size="13" font-weight="700" fill="currentColor">${appName}</text>
          <text x="244" y="27" text-anchor="end" font-size="10" font-family="monospace" fill="var(--accent)">${tabName}</text>
          <text x="20" y="96" font-size="38" font-weight="700" font-family="monospace" fill="currentColor">29°C</text>
          <text x="20" y="118" font-size="12" fill="var(--ink-secondary)">Cerah Berawan · AQI 34 (Baik)</text>
          <circle cx="212" cy="88" r="22" fill="#E6AD5C"/>
          <rect x="14" y="142" width="232" height="72" rx="8" fill="var(--bg-canvas)" stroke="var(--border-hairline)"/>
          <path d="M26 196 Q75 162 125 182 T232 164" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
          <text x="26" y="160" font-size="10" font-family="monospace" fill="var(--ink-muted)">Tren suhu &amp; peluang hujan 24 jam</text>
          ${['Sen  30° / 23°', 'Sel  28° / 22°', 'Rab  31° / 23°'].map((row, i) => `
            <rect x="14" y="${228 + i * 40}" width="232" height="32" rx="6" fill="var(--bg-canvas)" stroke="var(--border-hairline)"/>
            <text x="26" y="${248 + i * 40}" font-size="11.5" font-family="monospace" fill="currentColor">${row}</text>
          `).join('')}
        </svg>
      `;

    case 'firewall':
    case 'browser':
    case 'updater':
    case 'mail':
    case 'notes':
    case 'keyboard':
    case 'launcher':
    case 'flashcards':
    case 'files':
    default:
      return `
        <svg viewBox="0 0 260 360" width="100%" style="background:var(--bg-surface);color:var(--ink-primary);">
          <rect x="0" y="0" width="260" height="46" fill="var(--bg-subtle)"/>
          <text x="16" y="28" font-size="13" font-weight="700" fill="currentColor">${appName}</text>
          <text x="244" y="28" text-anchor="end" font-size="10" font-family="monospace" fill="var(--accent)">${tabName}</text>
          <rect x="14" y="60" width="232" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--border-hairline)"/>
          <text x="26" y="84" font-size="11.5" font-weight="700" fill="var(--accent)">${tabName}</text>
          <text x="26" y="102" font-size="10.5" fill="var(--ink-secondary)">Berjalan lokal · Bebas pelacak &amp; iklan</text>
          ${[0, 1, 2, 3].map((i) => {
            const y = 132 + i * 54;
            return `
              <rect x="14" y="${y}" width="232" height="44" rx="6" fill="var(--bg-canvas)" stroke="var(--border-hairline)"/>
              <circle cx="30" cy="${y + 22}" r="6" fill="${i === tabIndex % 4 ? 'var(--accent)' : 'var(--border-medium)'}"/>
              <rect x="46" y="${y + 13}" width="${130 - i * 12}" height="8" rx="2" fill="var(--ink-primary)" opacity="0.72"/>
              <rect x="46" y="${y + 26}" width="${90 + i * 10}" height="6" rx="2" fill="var(--ink-muted)" opacity="0.45"/>
            `;
          }).join('')}
        </svg>
      `;
  }
}
