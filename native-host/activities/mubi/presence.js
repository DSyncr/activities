/**
 * Syncr Activity: MUBI
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/mubi/logo.png';

module.exports = {
  id:         'mubi',
  name:       'MUBI',
  clientId:   '1522350158740979843',
  urlPattern: '*://mubi.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'MUBI', logo: LOGO, details: 'Browsing MUBI' });
    }
    const labels = {
      watching: 'Watching a film',
      film: 'Viewing a film',
      showing: 'Browsing the showing',
    };
    return syncr.presence().watching('MUBI').details(labels[mode] || context || 'Browsing MUBI').largeImage(LOGO, 'MUBI').build();
  },
};