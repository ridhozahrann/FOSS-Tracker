export function getRepoUrl(repo) {
  return `https://github.com/${repo}`;
}

export function getSourceUrl(appOrRepo) {
  if (typeof appOrRepo === 'string') {
    return appOrRepo.startsWith('http') ? appOrRepo : getRepoUrl(appOrRepo);
  }
  if (!appOrRepo) return 'https://github.com';
  if (appOrRepo.sourceUrl) return appOrRepo.sourceUrl;
  return getRepoUrl(appOrRepo.repo);
}

export function getReleasesUrl(appOrRepo) {
  if (typeof appOrRepo === 'string') {
    return `https://github.com/${appOrRepo}/releases`;
  }
  if (!appOrRepo) return 'https://github.com';
  if (appOrRepo.sourceUrl && !appOrRepo.sourceUrl.includes('github.com')) {
    return appOrRepo.fdroidUrl || appOrRepo.izzyUrl || appOrRepo.sourceUrl;
  }
  return `https://github.com/${appOrRepo.repo}/releases`;
}

export function getObtainiumDeepLink(appOrRepo) {
  return `obtainium://add/${getSourceUrl(appOrRepo)}`;
}

export function buildObtainiumAppObject(app) {
  const sourceUrl = getSourceUrl(app);
  const [author = '', idName = app.slug] = String(app.repo || '').split('/');
  const packageId = app.packageId || `foss.tracker.${app.slug.replace(/[^a-z0-9]/gi, '.')}`;
  return {
    id: packageId,
    url: sourceUrl,
    author: author || idName,
    name: app.name,
    preferredApkIndex: 0,
    additionalSettings: JSON.stringify({
      includePrereleases: false,
      fallbackToOlderReleases: true,
      apkFilterRegEx: '',
      invertAPKFilter: false,
      trackOnly: !app.apkDirect,
      versionExtractionRegEx: '',
      matchGroupToUse: '',
      versionDetection: true,
      releaseDateAsVersion: false,
      useVersionCodeAsOSVersion: false,
      apkUrlRegEx: '',
      autoApkFilterByArch: true,
      appName: app.name,
      exemptFromBackgroundUpdates: false,
      skipUpdateNotifications: false,
      about: app.tagline,
    }),
    overrideSource: null,
  };
}

export function buildObtainiumSingleConfig(app) {
  return JSON.stringify(buildObtainiumAppObject(app), null, 2);
}

export function buildObtainiumBulkExport(apps) {
  const payload = {
    apps: apps.map((app) => buildObtainiumAppObject(app)),
  };
  return JSON.stringify(payload, null, 2);
}

export function buildMarkdownList(apps, title = 'Daftar Aplikasi FOSS Tracker') {
  const lines = [`# ${title}`, ''];
  for (const app of apps) {
    const alts = (app.alternatives || []).slice(0, 2).join(', ');
    const altSuffix = alts ? ` *(Alternatif: ${alts})*` : '';
    lines.push(
      `- **${app.name}** (\`${app.latestVersion}\`, ~${app.apkSizeMb} MB, ${app.license}) — ${app.tagline}${altSuffix}  \n  Sumber: ${getSourceUrl(app)}`
    );
  }
  lines.push('');
  lines.push('_Diekspor dari FOSS Tracker_');
  return lines.join('\n');
}

export function buildPlainUrlList(apps) {
  return apps.map((app) => getSourceUrl(app)).join('\n');
}
