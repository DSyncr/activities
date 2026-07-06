/**
 * Syncr Activity: Codeberg
 * Shows repo path (owner/repo) as state for public repositories.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/codeberg/logo.png';

module.exports = {
  id:         'codeberg',
  name:       'Codeberg',
  clientId:   '1522350158740979843',
  urlPattern: '*://codeberg.org/*',

  formatPresence({ mode, details: label, state: repoPath, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Codeberg', logo: LOGO, details: 'Browsing Codeberg' });
    }

    const builder = syncr.presence()
      .watching('Codeberg')
      .details(label || 'Using Codeberg')
      .largeImage(LOGO, 'Codeberg');

    if (repoPath) builder.state(repoPath);
    if (pageUrl?.startsWith('https://')) builder.button('View on Codeberg', pageUrl);

    return builder.build();
  },
};
