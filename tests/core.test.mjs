import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { APPS } from '../src/data/apps.js';
import { CURATED_COLLECTIONS } from '../src/data/collections.js';
import { formatAndroidSdk, getAntiFeatureMeta } from '../src/lib/catalog.js';
import { searchAndFilterApps, computeCatalogStats, paginateResults } from '../src/lib/search.js';
import { validateRepositorySubmission, parseGitHubRepoInput } from '../src/lib/github.js';
import { buildObtainiumBulkExport, getObtainiumDeepLink, getSourceUrl } from '../src/lib/obtainium.js';
import { computeHealthScore, formatRelativeDate } from '../src/lib/health.js';

test('Curated catalog integrity: 40 apps with valid packageId, distribution, and successor links', () => {
  assert.equal(APPS.length, 40);
  const stats = computeCatalogStats(APPS);
  assert.equal(stats.aktif, 35);
  assert.equal(stats.jarang, 2);
  assert.equal(stats.arsip, 3);

  const slugs = new Set(APPS.map((a) => a.slug));
  for (const app of APPS) {
    assert.ok(app.packageId, `${app.slug} must have packageId`);
    assert.equal(app.curated, true);
    if (app.status === 'arsip') {
      assert.ok(app.archivedReason, `${app.slug} must have archivedReason`);
      assert.ok(slugs.has(app.successorSlug), `${app.slug} successor must exist`);
    }
  }
  for (const col of CURATED_COLLECTIONS) {
    assert.ok(col.appSlugs.length >= 6);
    for (const s of col.appSlugs) {
      assert.ok(slugs.has(s), `Collection ${col.slug} references missing slug ${s}`);
    }
  }
});

test('Synced public assets: WebP curated icons, curated-live.json, and screened wide-index.json', () => {
  const curatedLive = JSON.parse(fs.readFileSync(path.resolve('public/data/curated-live.json'), 'utf8'));
  const wideIndex = JSON.parse(fs.readFileSync(path.resolve('public/data/wide-index.json'), 'utf8'));
  const syncMeta = JSON.parse(fs.readFileSync(path.resolve('public/data/sync-meta.json'), 'utf8'));

  assert.equal(Object.keys(curatedLive).length, 40);
  assert.ok(wideIndex.length >= 500, 'wide-index.json must contain >= 500 screened FOSS apps');
  assert.equal(syncMeta.wideCount, wideIndex.length);

  const curatedPids = new Set(APPS.map((a) => a.packageId));
  for (const w of wideIndex) {
    assert.ok(!curatedPids.has(w.packageId), `Duplicate packageId in wide index: ${w.packageId}`);
    assert.ok(w.slug.startsWith('pkg-'));
    assert.ok(w.apkDownloadUrl);
    assert.ok(w.iconUrl);
    assert.equal(w.curated, false);
  }

  let localWebpCount = 0;
  for (const app of APPS) {
    const iconFile = path.resolve(`public/icons/${app.slug}.webp`);
    if (fs.existsSync(iconFile)) {
      localWebpCount += 1;
      assert.ok(fs.statSync(iconFile).size > 100);
    }
  }
  assert.ok(localWebpCount >= 38, 'At least 38 curated WebP icons must exist locally');
});

test('Alternative search strips Indonesian filler prefixes and finds proprietary equivalents', () => {
  const ytResults = searchAndFilterApps(APPS, { query: 'pengganti YouTube' });
  assert.ok(ytResults.length >= 1);
  assert.equal(ytResults[0].slug, 'newpipe');
  assert.equal(ytResults[0].matchReason.type, 'alternative');

  const airdropResults = searchAndFilterApps(APPS, { query: 'AirDrop' });
  assert.equal(airdropResults[0].slug, 'localsend');

  const camResults = searchAndFilterApps(APPS, { query: 'alternatif CamScanner' });
  assert.equal(camResults[0].slug, 'oss-document-scanner');

  const authResults = searchAndFilterApps(APPS, { query: 'Google Authenticator' });
  assert.ok(['aegis-authenticator', 'ente-auth'].includes(authResults[0].slug));

  const pwResults = searchAndFilterApps(APPS, { query: 'password manager' });
  assert.equal(pwResults[0].slug, 'keepassdx');

  const debloatResults = searchAndFilterApps(APPS, { query: 'debloat hp' });
  assert.equal(debloatResults[0].slug, 'canta');
});

test('Cross-catalog search, Anti-Features filter, pagination, and anti-stars-bias ranking work accurately', () => {
  const wideIndex = JSON.parse(fs.readFileSync(path.resolve('public/data/wide-index.json'), 'utf8'));
  const combined = [...APPS, ...wideIndex];

  // Cross-catalog search finds wide-index apps even when scope defaults to curated
  const wideOnlyTarget = wideIndex[0];
  const hit = searchAndFilterApps(combined, { scope: 'curated', query: wideOnlyTarget.packageId });
  assert.ok(hit.some((x) => x.slug === wideOnlyTarget.slug));

  // Scope 'all' returns all matching items and paginates 24 per page
  const allHealth = searchAndFilterApps(combined, { scope: 'all', sort: 'health' });
  assert.ok(allHealth.length > 500);
  const firstArchivedIdx = allHealth.findIndex((a) => a.status === 'arsip');
  const lastActiveIdx = allHealth.findLastIndex((a) => a.status === 'aktif');
  assert.ok(lastActiveIdx < firstArchivedIdx, 'All active apps must rank above archived high-star apps');

  const page1 = paginateResults(allHealth, 1, 24);
  const page2 = paginateResults(allHealth, 2, 24);
  assert.equal(page1.items.length, 24);
  assert.equal(page2.items.length, 24);
  assert.notEqual(page1.items[0].slug, page2.items[0].slug);

  // Clean privacy filter excludes items with antiFeatures
  const withAf = [
    { ...APPS[0], antiFeatures: ['NonFreeNet'] },
    { ...APPS[1], antiFeatures: [] },
  ];
  const cleanOnly = searchAndFilterApps(withAf, { scope: 'all', cleanPrivacyOnly: true });
  assert.equal(cleanOnly.length, 1);
  assert.equal(cleanOnly[0].slug, APPS[1].slug);
});

test('GitHub submission validator rejects libraries/SDKs, catches duplicates, and approves valid Android APK repos', async () => {
  assert.equal(parseGitHubRepoInput('https://github.com/uazo/cromite/').repo, 'uazo/cromite');
  assert.equal(parseGitHubRepoInput('invalid input').valid, false);

  const mockResponses = {
    'https://api.github.com/repos/square/retrofit': {
      status: 200,
      ok: true,
      json: async () => ({
        full_name: 'square/retrofit',
        description: 'A type-safe HTTP client for Android and the JVM library SDK',
        language: 'Java',
        topics: ['android', 'library', 'sdk'],
        archived: false,
        private: false,
        stargazers_count: 43200,
        open_issues_count: 100,
        pushed_at: '2026-11-10T00:00:00Z',
        license: { spdx_id: 'Apache-2.0' },
      }),
    },
    'https://api.github.com/repos/square/retrofit/releases/latest': { status: 404, ok: false },
    'https://api.github.com/repos/futo-org/grayjay-android': {
      status: 200,
      ok: true,
      json: async () => ({
        full_name: 'futo-org/grayjay-android',
        description: 'Multi-platform Android video player app',
        language: 'Kotlin',
        topics: ['android', 'android-app', 'foss'],
        archived: false,
        private: false,
        stargazers_count: 6800,
        open_issues_count: 140,
        pushed_at: '2026-12-04T00:00:00Z',
        license: { spdx_id: 'Source-First' },
      }),
    },
    'https://api.github.com/repos/futo-org/grayjay-android/releases/latest': {
      status: 200,
      ok: true,
      json: async () => ({
        tag_name: 'v274',
        published_at: '2026-11-28T00:00:00Z',
        assets: [
          {
            name: 'app-universal-release.apk',
            size: 46500000,
            browser_download_url: 'https://github.com/futo-org/grayjay-android/releases/latest',
          },
        ],
      }),
    },
    'https://api.github.com/repos/TeamNewPipe/NewPipe': {
      status: 200,
      ok: true,
      json: async () => ({
        full_name: 'TeamNewPipe/NewPipe',
        description: 'Lightweight YouTube streaming front-end for Android',
        language: 'Java',
        topics: ['android', 'youtube'],
        archived: false,
        private: false,
        stargazers_count: 33400,
        open_issues_count: 600,
        pushed_at: '2026-12-06T00:00:00Z',
        license: { spdx_id: 'GPL-3.0' },
      }),
    },
    'https://api.github.com/repos/TeamNewPipe/NewPipe/releases/latest': { status: 404, ok: false },
  };

  const mockFetch = async (url) => mockResponses[url] || { status: 404, ok: false };

  const libRes = await validateRepositorySubmission('https://github.com/square/retrofit', APPS, {
    fetchFn: mockFetch,
  });
  assert.equal(libRes.ok, false);
  assert.equal(libRes.checks.find((c) => c.id === 'not-library').status, 'fail');

  const dupRes = await validateRepositorySubmission('TeamNewPipe/NewPipe', APPS, {
    fetchFn: mockFetch,
  });
  assert.equal(dupRes.ok, false);
  assert.equal(dupRes.checks.find((c) => c.id === 'duplicate').status, 'fail');

  const validRes = await validateRepositorySubmission(
    'https://github.com/futo-org/grayjay-android',
    APPS,
    { fetchFn: mockFetch }
  );
  assert.equal(validRes.ok, true);
  assert.equal(validRes.checks.find((c) => c.id === 'apk-release').status, 'pass');
});

test('Obtainium multi-host URLs, SDK formatting, and Anti-Features labels', () => {
  const sample = APPS.slice(0, 2);
  assert.equal(
    getObtainiumDeepLink('TeamNewPipe/NewPipe'),
    'obtainium://add/https://github.com/TeamNewPipe/NewPipe'
  );
  const kdeApp = APPS.find((a) => a.slug === 'kde-connect');
  assert.equal(getSourceUrl(kdeApp), 'https://invent.kde.org/network/kdeconnect-android');
  assert.equal(getObtainiumDeepLink(kdeApp), 'obtainium://add/https://invent.kde.org/network/kdeconnect-android');

  const parsed = JSON.parse(buildObtainiumBulkExport(sample));
  assert.equal(parsed.apps.length, 2);
  assert.equal(parsed.apps[0].url, 'https://github.com/TeamNewPipe/NewPipe');
  assert.ok(computeHealthScore(APPS[0]) >= 85);
  assert.equal(formatRelativeDate('2026-12-06', '2026-12-08'), '2 hari lalu');
  assert.equal(formatAndroidSdk(26), 'Android 8.0');
  assert.equal(formatAndroidSdk(35), 'Android 15');
  assert.ok(getAntiFeatureMeta('NonFreeNet').label.includes('Jaringan'));
});
