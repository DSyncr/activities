/**
 * Syncr Activity: npm
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/npm/logo.png';

module.exports = {
  id:         'npm',
  name:       'npm',
  clientId:   '1522350158740979843',
  urlPattern: '*://npmjs.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'npm', logo: LOGO, details: 'Browsing npm' });
    }
    const labels = {
      package: 'Viewing a package',
      search: 'Searching packages',
      org: 'Viewing an org',
    };
    return syncr.presence().watching('npm').details(labels[mode] || context || 'Browsing npm').largeImage(LOGO, 'npm').build();
  },
};