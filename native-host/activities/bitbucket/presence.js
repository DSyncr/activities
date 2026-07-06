/**
 * Syncr Activity: Bitbucket
 * Privacy-first â€” no repo names, usernames, or content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/bitbucket/logo.png';

const LABELS = {
  issue:     'Viewing an issue',
  issues:    'Browsing issues',
  pr:        'Viewing a pull request',
  prs:       'Browsing pull requests',
  code:      'Browsing code',
  pipelines: 'Viewing pipelines',
  repo:      'Viewing a repository',
  profile:   'Viewing a workspace',
};

module.exports = {
  id:         'bitbucket',
  name:       'Bitbucket',
  clientId:   '1522350158740979843',
  urlPattern: '*://bitbucket.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Bitbucket', logo: LOGO, details: 'Browsing Bitbucket' });
    }
    return syncr.presence().watching('Bitbucket').details(LABELS[mode] || context || 'Using Bitbucket').largeImage(LOGO, 'Bitbucket').build();
  },
};
