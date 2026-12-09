import test from 'node:test';
import assert from 'node:assert/strict';

import { APPS } from '../src/data/apps.js';
import { CURATED_COLLECTIONS } from '../src/data/collections.js';
import { searchAndFilterApps, computeCatalogStats } from '../src/lib/search.js';
import { validateRepositorySubmission, parseGitHubRepoInput } from '../src/lib/github.js';
import { buildObtainiumBulkExport, getObtainiumDeepLink } from '../src/lib/obtainium.js';
import { computeHealthScore, formatRelativeDate } from '../src/lib/health.js';

test('Catalog integrity: 27 apps with valid distribution and successor links', () => {
  assert.equal(APPS.length, 27);
  const stats = computeCatalogStats(APPS);
  assert.equal(stats.aktif, 22);
  assert.equal(stats.jarang, 2);
  assert.equal(stats.arsip, 3);

  const slugs = new Set(APPS.map((a) => a.slug));
  for (const app of APPS) {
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
  assert.equal(authResults[0].slug, 'aegis-authenticator');
});

test('Indonesian functional queries match relevant apps', () => {
  const pdfResults = searchAndFilterApps(APPS, { query: 'kompres pdf' });
  const pdfSlugs = pdfResults.map((a) => a.slug);
  assert.ok(pdfSlugs.includes('oss-document-scanner'));
  assert.ok(pdfSlugs.includes('image-toolbox'));

  const notesResults = searchAndFilterApps(APPS, { query: 'catatan offline' });
  const noteSlugs = notesResults.map((a) => a.slug);
  assert.ok(noteSlugs.includes('markor'));
  assert.ok(noteSlugs.includes('saber'));

  const dlResults = searchAndFilterApps(APPS, { query: 'unduh media' });
  assert.ok(dlResults.some((a) => a.slug === 'seal'));
});

test('Filters and anti-stars-bias default health sorting work accurately', () => {
  const sorted = searchAndFilterApps(APPS, { sort: 'health' });
  const firstArchivedIdx = sorted.findIndex((a) => a.status === 'arsip');
  const lastActiveIdx = sorted.findLastIndex((a) => a.status === 'aktif');
  assert.ok(lastActiveIdx < firstArchivedIdx, 'All active apps must rank above archived high-star apps');

  const archived = searchAndFilterApps(APPS, { status: 'arsip' });
  assert.equal(archived.length, 3);

  const noDirectApk = APPS.filter((a) => !a.apkDirect);
  assert.equal(noDirectApk.length, 1);
  assert.equal(noDirectApk[0].slug, 'organic-maps');

  const smallActive = searchAndFilterApps(APPS, {
    status: 'aktif',
    sizeBucket: 'lt10',
    channels: ['apkDirect', 'fdroid'],
  });
  assert.ok(smallActive.length >= 3);
  for (const app of smallActive) {
    assert.ok(app.apkSizeMb < 10);
    assert.equal(app.apkDirect, true);
    assert.ok(app.fdroidUrl);
  }

  const mitApps = searchAndFilterApps(APPS, { license: 'MIT' });
  assert.ok(mitApps.every((a) => a.license === 'MIT'));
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

test('Obtainium deep link, bulk JSON export, and health score formatting', () => {
  const sample = APPS.slice(0, 2);
  assert.equal(
    getObtainiumDeepLink('TeamNewPipe/NewPipe'),
    'obtainium://add/https://github.com/TeamNewPipe/NewPipe'
  );
  const parsed = JSON.parse(buildObtainiumBulkExport(sample));
  assert.equal(parsed.apps.length, 2);
  assert.equal(parsed.apps[0].url, 'https://github.com/TeamNewPipe/NewPipe');
  assert.ok(computeHealthScore(APPS[0]) >= 85);
  assert.equal(formatRelativeDate('2026-12-06', '2026-12-08'), '2 hari lalu');
});
