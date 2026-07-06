/**
 * Syncr Activity: Forgejo (all self-hosted instances)
 *
 * Detected via meta[name='generator'] content â€” covers Forgejo and Gitea instances.
 * No repo names, usernames, or content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/forgejo/logo.png';

const LABELS = {
  issue:    'Viewing an issue',
  issues:   'Browsing issues',
  pr:       'Viewing a pull request',
  prs:      'Browsing pull requests',
  code:     'Browsing code',
  repo:     'Viewing a repository',
  profile:  'Viewing a profile',
  browsing: 'Browsing',
};

module.exports = {
  id:         'forgejo',
  name:       'Forgejo',
  clientId:   '1522350158740979843',
  urlPattern: '*://*/forgejo/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Forgejo', logo: LOGO, details: 'Browsing Forgejo' });
    }
    return syncr.presence().watching('Forgejo').details(LABELS[mode] || context || 'Using Forgejo').largeImage(LOGO, 'Forgejo').build();
  },
};
