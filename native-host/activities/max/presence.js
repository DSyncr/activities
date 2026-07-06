/**
 * Syncr Activity: Max
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/max/logo.png';

module.exports = {
  id:         'max',
  name:       'Max',
  clientId:   '1522350158740979843',
  urlPattern: '*://max.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Max', logo: LOGO, details: 'Browsing Max' });
    }
    const labels = {
      watching: 'Watching',
      series: 'Browsing series',
      movies: 'Browsing movies',
    };
    return syncr.presence().watching('Max').details(labels[mode] || context || 'Browsing Max').largeImage(LOGO, 'Max').build();
  },
};