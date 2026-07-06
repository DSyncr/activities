/**
 * Syncr Activity: Letterboxd
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/letterboxd/logo.png';

module.exports = {
  id:         'letterboxd',
  name:       'Letterboxd',
  clientId:   '1522350158740979843',
  urlPattern: '*://letterboxd.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Letterboxd', logo: LOGO, details: 'Browsing Letterboxd' });
    }
    const labels = {
      film: 'Viewing a film',
      profile: 'Viewing a profile',
      list: 'Viewing a list',
      diary: 'Viewing a diary',
      reviews: 'Viewing reviews',
    };
    return syncr.presence().watching('Letterboxd').details(labels[mode] || context || 'Browsing Letterboxd').largeImage(LOGO, 'Letterboxd').build();
  },
};