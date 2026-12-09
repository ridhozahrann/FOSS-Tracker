import { CATALOG_SNAPSHOT_DATE } from '../data/apps.js';

const MONTHS_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

export function formatIsoDateId(isoDate) {
  if (!isoDate) return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate);
  if (!match) return isoDate;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = MONTHS_ID[monthIdx] || match[2];
  return `${day} ${monthName} ${year}`;
}

export function daysBetween(isoDate, referenceDate = CATALOG_SNAPSHOT_DATE) {
  if (!isoDate) return 9999;
  const target = Date.parse(isoDate.slice(0, 10) + 'T00:00:00Z');
  const ref = Date.parse(referenceDate.slice(0, 10) + 'T00:00:00Z');
  if (Number.isNaN(target) || Number.isNaN(ref)) return 9999;
  return Math.max(0, Math.round((ref - target) / 86400000));
}

export function formatRelativeDate(isoDate, referenceDate = CATALOG_SNAPSHOT_DATE) {
  if (!isoDate) return 'Tidak diketahui';
  const days = daysBetween(isoDate, referenceDate);
  if (days === 0) return 'Hari ini';
  if (days === 1) return 'Kemarin';
  if (days < 7) return `${days} hari lalu`;
  if (days < 30) {
    const weeks = Math.floor(days / 7);
    return `${weeks} minggu lalu`;
  }
  if (days < 365) {
    const months = Math.max(1, Math.floor(days / 30));
    return `${months} bulan lalu`;
  }
  const years = Math.floor(days / 365);
  return `${years} tahun lalu`;
}

export function getStatusMeta(status) {
  switch (status) {
    case 'aktif':
      return {
        id: 'aktif',
        label: 'Aktif Dirawat',
        shortLabel: 'Aktif',
        tone: 'active',
        criterion: 'Rilis atau pembaruan kode dalam 90 hari terakhir dengan kanal distribusi resmi.',
      };
    case 'jarang':
      return {
        id: 'jarang',
        label: 'Jarang Diperbarui',
        shortLabel: 'Jarang',
        tone: 'slow',
        criterion: 'Pembaruan terakhir lebih dari 6 bulan lalu; proyek stabil atau minim pengembang.',
      };
    case 'arsip':
    default:
      return {
        id: 'arsip',
        label: 'Tidak Aktif / Diarsipkan',
        shortLabel: 'Diarsipkan',
        tone: 'archived',
        criterion: 'Pengembangan berhenti atau repository diarsipkan. Pertimbangkan aplikasi penerus.',
      };
  }
}

export function computeHealthScore(app, referenceDate = CATALOG_SNAPSHOT_DATE) {
  let score = 0;

  // 1. Status pemeliharaan (maks 40)
  if (app.status === 'aktif') score += 40;
  else if (app.status === 'jarang') score += 20;
  else score += 4;

  // 2. Kesegaran rilis (maks 25)
  const releaseAge = daysBetween(app.latestReleaseDate, referenceDate);
  if (releaseAge <= 30) score += 25;
  else if (releaseAge <= 90) score += 20;
  else if (releaseAge <= 180) score += 13;
  else if (releaseAge <= 365) score += 6;

  // 3. Kesiapan aset APK & kanal distribusi (maks 20)
  if (app.apkDirect) score += 14;
  else if (app.fdroidUrl || app.izzyUrl) score += 10;
  if (app.fdroidUrl || app.izzyUrl) score += 6;

  // 4. Kelengkapan dokumentasi & respons issue (maks 15)
  const docs = app.docsChecklist || {};
  const docsCount = ['readme', 'licenseFile', 'changelog', 'reproducible'].filter((k) => docs[k]).length;
  score += Math.round((docsCount / 4) * 8);

  const respDays = app.issueHealth?.medianResponseDays;
  if (typeof respDays === 'number') {
    if (respDays <= 4) score += 7;
    else if (respDays <= 10) score += 4;
    else score += 2;
  }

  return Math.min(100, Math.max(0, score));
}

export function formatStarsCompact(stars) {
  if (!stars && stars !== 0) return '—';
  if (stars >= 1000) {
    const k = stars / 1000;
    return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(stars);
}
