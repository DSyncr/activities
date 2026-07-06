/**
 * Syncr Activity: Bandcamp
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/bandcamp/logo.png';

module.exports = {
  id:         'bandcamp',
  name:       'Bandcamp',
  clientId:   '1522350158740979843',
  urlPattern: '*://bandcamp.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Bandcamp', logo: LOGO, details: 'Browsing Bandcamp' });
    }
    const labels = {
      album: 'Browsing an album',
      discover: 'Discovering music',
      search: 'Searching',
    };
    return syncr.presence().playing('Bandcamp').details(labels[mode] || context || 'Browsing Bandcamp').largeImage(LOGO, 'Bandcamp').build();
  },
};