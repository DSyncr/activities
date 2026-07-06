/**
 * Syncr Activity: Pinterest
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/pinterest/logo.png';

module.exports = {
  id:         'pinterest',
  name:       'Pinterest',
  clientId:   '1522350158740979843',
  urlPattern: '*://pinterest.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Pinterest', logo: LOGO, details: 'Browsing Pinterest' });
    }
    const labels = {
      pin: 'Viewing a pin',
      search: 'Searching',
      explore: 'Browsing ideas',
    };
    return syncr.presence().watching('Pinterest').details(labels[mode] || context || 'Browsing Pinterest').largeImage(LOGO, 'Pinterest').build();
  },
};