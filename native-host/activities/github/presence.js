/**
 * Syncr Activity: GitHub
 *
 * Rich presence for github.com and gist.github.com — repositories, issues,
 * pull requests, files, profiles, gists, and global browsing.
 */

const DEFAULT_PREFS = {
  genericPresence:  false,
  shareBrowsing:    true,
  detailedBrowsing: true,
  showArtwork:      true,
  showButtons:      true,
  showSmallStatus:  true,
  showRepoName:     true,
  showIssueTitles:  true,
  showSearchQuery:  true,
  showProfileTabs:  true,
};

const BROWSING_MODES = new Set([
  'browsing',
  'searching',
]);

function truncate(s, max = 128) {
  const str = String(s ?? '').trim();
  if (!str) return '';
  return str.length <= max ? str : `${str.slice(0, max - 1)}…`;
}

function resolvePrefs(raw) {
  const merged = { ...DEFAULT_PREFS, ...(raw || {}) };

  for (const [key, def] of Object.entries(DEFAULT_PREFS)) {
    if (typeof def !== 'boolean' || merged[key] === undefined) continue;
    if (typeof merged[key] !== 'boolean') {
      merged[key] = merged[key] !== false && merged[key] !== 'false' && merged[key] !== '0';
    }
  }

  return merged;
}

function largeImage(avatarUrl, fallback = 'github_logo') {
  const url = String(avatarUrl ?? '').trim();
  if (url.startsWith('https://') && !/\/u\/?$/.test(url)) return url;
  return fallback;
}

function isBrowsingMode(mode) {
  return BROWSING_MODES.has(mode);
}

function shouldHideForBrowsing(mode, prefs) {
  if (prefs.shareBrowsing) return false;
  return isBrowsingMode(mode);
}

function browsingLabel(details, prefs) {
  if (!prefs.detailedBrowsing) return 'Browsing GitHub';
  return truncate(details) || 'Browsing GitHub';
}

function maybeRepo(state, data, prefs) {
  if (!prefs.showRepoName || !data.repoFull) return state;
  const repo = truncate(data.repoFull);
  if (!state) return repo;
  if (state.includes(repo)) return state;
  return `${repo} — ${state}`;
}

function issueState(data, prefs, titleField = 'issueTitle') {
  if (!prefs.showIssueTitles) {
    return prefs.showRepoName ? truncate(data.repoFull) : '';
  }
  const st = truncate(data.state) || truncate(data[titleField]) || '';
  return maybeRepo(st, data, prefs);
}

function applyBase(builder, data, prefs) {
  if (prefs.showSmallStatus) {
    builder.smallStatus('browsing', 'GitHub');
  }

  if (prefs.showArtwork) {
    builder.largeImage(largeImage(data.avatarUrl), 'GitHub');
  }

  return builder;
}

function maybeButton(builder, prefs, label, url) {
  if (prefs.showButtons && url) builder.button(label, url);
  return builder;
}

function buildGeneric(data, syncr, prefs, pageUrl) {
  const builder = applyBase(
    syncr.presence()
      .watching('GitHub')
      .details('On GitHub')
      .state('Browsing'),
    data,
    prefs,
  );

  return maybeButton(builder, prefs, 'Open GitHub', pageUrl || 'https://github.com').build();
}

module.exports = {
  id:         'github',
  name:       'GitHub',
  clientId:   '1521997378209714206',
  urlPattern: '*://github.com/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode    = data.mode || 'browsing';
    const details = truncate(data.details);
    const state   = truncate(data.state);

    if (prefs.genericPresence) {
      return buildGeneric(data, syncr, prefs, pageUrl);
    }

    if (shouldHideForBrowsing(mode, prefs)) {
      return null;
    }

    const builder = applyBase(
      syncr.presence().watching('GitHub'),
      data,
      prefs,
    );

    switch (mode) {
      case 'viewing_profile': {
        const name = data.profileName || 'someone';
        const tab  = prefs.showProfileTabs ? data.profileTab : '';
        builder
          .details(tab ? `Viewing ${name}'s ${tab}` : `Viewing ${name}'s profile`)
          .state(tab ? '' : 'Profile');
        maybeButton(builder, prefs, 'View Profile', pageUrl);
        break;
      }

      case 'viewing_org':
        builder.details(details || 'Viewing an organization');
        if (state) builder.state(state);
        maybeButton(builder, prefs, 'View Organization', pageUrl);
        break;

      case 'viewing_org_people':
        builder.details(details || 'Viewing organization');
        maybeButton(builder, prefs, 'View Organization', pageUrl);
        break;

      case 'viewing_gist':
        builder
          .details(details || 'Browsing gist')
          .state(
            prefs.showIssueTitles && data.gistName
              ? `${data.gistName} by ${data.gistOwner}`
              : (state || ''),
          );
        maybeButton(builder, prefs, 'View Gist', pageUrl);
        break;

      case 'creating_gist':
        builder.details(details || 'Creating a GitHub gist');
        maybeButton(builder, prefs, 'Open GitHub', pageUrl);
        break;

      case 'creating_issue':
        builder.details(
          details || (prefs.showRepoName && data.repoFull
            ? `Creating an issue in ${data.repoFull}`
            : 'Creating an issue'),
        );
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'viewing_issue':
        builder
          .details(details || (data.issueNum ? `Looking at issue #${data.issueNum}` : 'Looking at an issue'))
          .state(issueState(data, prefs, 'issueTitle'));
        maybeButton(builder, prefs, 'View Issue', pageUrl);
        break;

      case 'browsing_issues':
        builder
          .details(details || 'Browsing issues')
          .state(maybeRepo(state || '', data, prefs));
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'viewing_pr':
        builder
          .details(details || (data.prNum ? `Looking at pull request #${data.prNum}` : 'Looking at a pull request'))
          .state(issueState(data, prefs, 'prTitle'));
        maybeButton(builder, prefs, 'View Pull Request', pageUrl);
        break;

      case 'browsing_prs':
        builder
          .details(details || 'Browsing pull requests')
          .state(maybeRepo(state || '', data, prefs));
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'viewing_discussion':
        builder
          .details(details || 'Looking at a discussion')
          .state(issueState(data, prefs, 'discussionTitle'));
        maybeButton(builder, prefs, 'View Discussion', pageUrl);
        break;

      case 'browsing_discussions':
        builder
          .details(details || 'Browsing discussions in')
          .state(maybeRepo(state || '', data, prefs));
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'viewing_file':
        builder
          .details(
            details || (prefs.showRepoName && data.repoFull
              ? `Browsing repository ${data.repoFull}`
              : 'Browsing a repository'),
          )
          .state(
            prefs.showIssueTitles && data.fileName
              ? `Viewing file ${data.fileName}`
              : (state || 'Viewing a file'),
          );
        maybeButton(builder, prefs, 'View File', pageUrl);
        break;

      case 'browsing_folder':
        builder
          .details(
            details || (prefs.showRepoName && data.repoFull
              ? `Browsing repository ${data.repoFull}`
              : 'Browsing a repository'),
          )
          .state(
            data.folderPath && prefs.showIssueTitles
              ? `In folder ${data.folderPath}`
              : (state || 'In a folder'),
          );
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'browsing_insights':
        builder
          .details(
            details || (prefs.showRepoName && data.repoFull
              ? `Browsing insights of ${data.repoFull}`
              : 'Browsing insights'),
          )
          .state(state || 'Insights');
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'browsing_repo':
        builder
          .details(details || 'Browsing repository')
          .state(maybeRepo(state || '', data, prefs));
        maybeButton(builder, prefs, 'View Repository', pageUrl);
        break;

      case 'searching':
        builder
          .details(details || 'Searching for')
          .state(
            prefs.showSearchQuery
              ? (state || data.searchQuery || '')
              : '',
          );
        maybeButton(builder, prefs, 'View Search', pageUrl);
        break;

      case 'browsing':
        builder
          .details(browsingLabel(details, prefs))
          .state(prefs.detailedBrowsing ? (state || '') : '');
        maybeButton(builder, prefs, 'Open GitHub', pageUrl);
        break;

      default:
        builder.details(browsingLabel(details, prefs));
        if (prefs.detailedBrowsing && state) builder.state(state);
        maybeButton(builder, prefs, 'Open GitHub', pageUrl);
        break;
    }

    return builder.build();
  },
};
