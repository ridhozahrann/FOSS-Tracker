export function parseGitHubRepoInput(rawInput) {
  const input = String(rawInput || '').trim();
  if (!input) return { valid: false, repo: null, error: 'Masukkan URL atau slug repository GitHub.' };

  let normalized = input.replace(/\.git$/i, '').replace(/\/+$/, '');
  const urlMatch = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/.*)?$/i.exec(normalized);
  if (urlMatch) {
    return { valid: true, owner: urlMatch[1], name: urlMatch[2], repo: `${urlMatch[1]}/${urlMatch[2]}` };
  }

  const slugMatch = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/.exec(normalized);
  if (slugMatch) {
    return { valid: true, owner: slugMatch[1], name: slugMatch[2], repo: `${slugMatch[1]}/${slugMatch[2]}` };
  }

  return {
    valid: false,
    repo: null,
    error: 'Format harus berupa tautan github.com/pemilik/repo atau slug pemilik/repo.',
  };
}

const DEMO_MOCK_REPOS = {
  'futo-org/grayjay-android': {
    full_name: 'futo-org/grayjay-android',
    description: 'Grayjay Android app - Multi-platform video streaming player without lock-in',
    language: 'Kotlin',
    topics: ['android', 'android-app', 'foss', 'video-player', 'kotlin'],
    archived: false,
    private: false,
    stargazers_count: 6850,
    open_issues_count: 148,
    pushed_at: '2026-12-04T10:15:00Z',
    license: { spdx_id: 'Source-First' },
    _release: {
      tag_name: 'v274',
      published_at: '2026-11-28T16:30:00Z',
      assets: [
        {
          name: 'app-universal-release.apk',
          size: 46500000,
          browser_download_url: 'https://github.com/futo-org/grayjay-android/releases/latest',
        },
      ],
    },
  },
  'square/retrofit': {
    full_name: 'square/retrofit',
    description: 'A type-safe HTTP client for Android and the JVM library SDK',
    language: 'Java',
    topics: ['android', 'http-client', 'library', 'java', 'sdk'],
    archived: false,
    private: false,
    stargazers_count: 43200,
    open_issues_count: 120,
    pushed_at: '2026-11-12T08:00:00Z',
    license: { spdx_id: 'Apache-2.0' },
    _release: null,
  },
  'TeamNewPipe/NewPipe': {
    full_name: 'TeamNewPipe/NewPipe',
    description: 'A libre lightweight streaming front-end for Android.',
    language: 'Java',
    topics: ['android', 'youtube', 'foss', 'streaming', 'apk'],
    archived: false,
    private: false,
    stargazers_count: 33400,
    open_issues_count: 612,
    pushed_at: '2026-12-06T12:00:00Z',
    license: { spdx_id: 'GPL-3.0' },
    _release: {
      tag_name: 'v0.27.8',
      published_at: '2026-11-29T14:20:00Z',
      assets: [
        {
          name: 'NewPipe_v0.27.8.apk',
          size: 11953766,
          browser_download_url: 'https://github.com/TeamNewPipe/NewPipe/releases/tag/v0.27.8',
        },
      ],
    },
  },
};

export async function fetchLiveRepoMetadata(repo, { fetchFn = typeof fetch === 'function' ? fetch : null } = {}) {
  if (!fetchFn) {
    throw new Error('Fetch API tidak tersedia di lingkungan ini.');
  }

  const headers = { Accept: 'application/vnd.github+json' };
  const repoResp = await fetchFn(`https://api.github.com/repos/${repo}`, { headers });
  if (repoResp.status === 404) {
    return { notFound: true };
  }
  if (repoResp.status === 403 || repoResp.status === 429) {
    throw new Error('RATE_LIMIT');
  }
  if (!repoResp.ok) {
    throw new Error(`HTTP_${repoResp.status}`);
  }
  const repoJson = await repoResp.json();

  let releaseJson = null;
  try {
    const relResp = await fetchFn(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (relResp.ok) {
      releaseJson = await relResp.json();
    }
  } catch {
    releaseJson = null;
  }

  return normalizeGitHubPayload(repoJson, releaseJson, 'live');
}

function normalizeGitHubPayload(repoJson, releaseJson, sourceMode) {
  const assets = Array.isArray(releaseJson?.assets) ? releaseJson.assets : [];
  const apkAsset = assets.find((a) => String(a.name || '').toLowerCase().endsWith('.apk')) || null;

  return {
    sourceMode,
    repo: repoJson.full_name,
    description: repoJson.description || '',
    language: repoJson.language || '',
    topics: Array.isArray(repoJson.topics) ? repoJson.topics : [],
    archived: Boolean(repoJson.archived),
    isPrivate: Boolean(repoJson.private),
    stars: repoJson.stargazers_count ?? 0,
    openIssues: repoJson.open_issues_count ?? 0,
    pushedAt: repoJson.pushed_at ? repoJson.pushed_at.slice(0, 10) : null,
    license: repoJson.license?.spdx_id && repoJson.license.spdx_id !== 'NOASSERTION' ? repoJson.license.spdx_id : 'Lainnya',
    latestRelease: releaseJson
      ? {
          tag: releaseJson.tag_name || '',
          publishedAt: releaseJson.published_at ? releaseJson.published_at.slice(0, 10) : null,
          apkAsset: apkAsset
            ? {
                name: apkAsset.name,
                sizeMb: Number((apkAsset.size / (1024 * 1024)).toFixed(1)),
                downloadUrl: apkAsset.browser_download_url,
              }
            : null,
        }
      : null,
  };
}

const LIBRARY_INDICATORS = [
  'library',
  'sdk',
  'gradle-plugin',
  'framework',
  'awesome-list',
  'awesome-',
  'boilerplate',
  'template',
  'sample',
  'wrapper',
  'http-client',
  'ui-components',
];

const ANDROID_LANGUAGES = new Set(['Kotlin', 'Java', 'Dart', 'C++', 'C', 'Rust']);

export async function validateRepositorySubmission(
  rawInput,
  existingApps = [],
  { fetchFn = typeof fetch === 'function' ? fetch : null } = {}
) {
  const parsed = parseGitHubRepoInput(rawInput);
  if (!parsed.valid) {
    return {
      ok: false,
      repo: null,
      metadata: null,
      checks: [
        {
          id: 'format',
          label: '1. Format URL & Akses Repository Publik',
          status: 'fail',
          detail: parsed.error,
        },
      ],
    };
  }

  const repoInputLower = parsed.repo.toLowerCase();
  const duplicateEntry = existingApps.find((a) => a.repo.toLowerCase() === repoInputLower);

  let metadata = null;
  let fetchErrorNote = null;

  try {
    const live = await fetchLiveRepoMetadata(parsed.repo, { fetchFn });
    if (live?.notFound) {
      return {
        ok: false,
        repo: parsed.repo,
        metadata: null,
        checks: [
          {
            id: 'public',
            label: '1. Repository Publik GitHub Ditemukan',
            status: 'fail',
            detail: `Repository ${parsed.repo} tidak ditemukan atau bersifat privat (HTTP 404).`,
          },
        ],
      };
    }
    metadata = live;
  } catch (err) {
    const mockKey = Object.keys(DEMO_MOCK_REPOS).find((k) => k.toLowerCase() === repoInputLower);
    if (mockKey) {
      const mock = DEMO_MOCK_REPOS[mockKey];
      metadata = normalizeGitHubPayload(mock, mock._release, 'simulasi');
      fetchErrorNote = 'API GitHub tidak dapat dijangkau/terkena batas kuota; menampilkan metadata simulasi uji coba.';
    } else if (duplicateEntry) {
      metadata = {
        sourceMode: 'katalog-lokal',
        repo: duplicateEntry.repo,
        description: duplicateEntry.tagline,
        language: 'Kotlin',
        topics: ['android', 'foss'],
        archived: duplicateEntry.status === 'arsip',
        isPrivate: false,
        stars: duplicateEntry.stars,
        openIssues: duplicateEntry.issueHealth?.open || 0,
        pushedAt: duplicateEntry.lastCommitDate,
        license: duplicateEntry.license,
        latestRelease: {
          tag: duplicateEntry.latestVersion,
          publishedAt: duplicateEntry.latestReleaseDate,
          apkAsset: duplicateEntry.apkDirect
            ? { name: `${duplicateEntry.slug}.apk`, sizeMb: duplicateEntry.apkSizeMb }
            : null,
        },
      };
    } else {
      return {
        ok: false,
        repo: parsed.repo,
        metadata: null,
        checks: [
          {
            id: 'public',
            label: '1. Koneksi Verifikasi GitHub API',
            status: 'warn',
            detail:
              err.message === 'RATE_LIMIT'
                ? 'Batas akses GitHub API publik sementara penuh. Coba beberapa saat lagi atau gunakan tombol contoh pratinjau.'
                : 'Gagal menghubungi api.github.com (periksa koneksi atau gunakan tombol contoh pratinjau).',
          },
        ],
      };
    }
  }

  const textBag = [
    metadata.repo,
    metadata.description,
    ...(metadata.topics || []),
  ]
    .join(' ')
    .toLowerCase();

  const isLibrary = LIBRARY_INDICATORS.some((term) => textBag.includes(term));
  const hasApk = Boolean(metadata.latestRelease?.apkAsset);
  const looksAndroid =
    hasApk ||
    (metadata.topics || []).some((t) => t.toLowerCase().includes('android') || t.toLowerCase().includes('apk')) ||
    textBag.includes('android') ||
    ANDROID_LANGUAGES.has(metadata.language);

  const checks = [
    {
      id: 'public',
      label: '1. Repository Publik & Tidak Diarsipkan',
      status: metadata.archived ? 'warn' : 'pass',
      detail: metadata.archived
        ? `Repository ${metadata.repo} berstatus diarsipkan di GitHub.${fetchErrorNote ? ` (${fetchErrorNote})` : ''}`
        : `Terverifikasi publik (${metadata.repo}, lisensi ${metadata.license}).${fetchErrorNote ? ` (${fetchErrorNote})` : ''}`,
    },
    {
      id: 'duplicate',
      label: '2. Belum Terdaftar di Katalog (Anti-Duplikat)',
      status: duplicateEntry ? 'fail' : 'pass',
      detail: duplicateEntry
        ? `Sudah terdaftar sebagai "${duplicateEntry.name}" di katalog FOSS Tracker.`
        : 'Belum ada di direktori—siap ditinjau sebagai entri baru.',
    },
    {
      id: 'not-library',
      label: '3. Aplikasi Pengguna Akhir (Bukan Library / SDK / Daftar Tautan)',
      status: isLibrary ? 'fail' : 'pass',
      detail: isLibrary
        ? 'Terindikasi sebagai library pengembang, SDK, atau template—bukan aplikasi Android siap pakai untuk pengguna akhir.'
        : 'Tidak ditemukan indikator library/SDK pada deskripsi maupun topik repository.',
    },
    {
      id: 'android-signal',
      label: '4. Indikasi Proyek Android',
      status: looksAndroid ? 'pass' : 'fail',
      detail: looksAndroid
        ? `Terdeteksi sinyal proyek Android (${metadata.language || 'multi-bahasa'}${hasApk ? ' + aset .apk' : ''}).`
        : 'Tidak ditemukan topik Android, bahasa proyek seluler, maupun berkas APK.',
    },
    {
      id: 'apk-release',
      label: '5. Ketersediaan Aset Rilis .apk Resmi',
      status: hasApk ? 'pass' : 'warn',
      detail: hasApk
        ? `Ditemukan berkas ${metadata.latestRelease.apkAsset.name} (${metadata.latestRelease.apkAsset.sizeMb} MB) pada rilis ${metadata.latestRelease.tag}.`
        : 'Belum ada file .apk langsung di GitHub Releases terbaru (perlu pengecekan kanal F-Droid/IzzyOnDroid).',
    },
  ];

  const hasFail = checks.some((c) => c.status === 'fail');

  return {
    ok: !hasFail,
    repo: metadata.repo,
    metadata,
    checks,
  };
}
