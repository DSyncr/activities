/**
 * Syncr Activity: Hulu
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/hulu/logo.png';

module.exports = {
  id:         'hulu',
  name:       'Hulu',
  clientId:   '1522350158740979843',
  urlPattern: '*://hulu.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Hulu', logo: LOGO, details: 'Browsing Hulu' });
    }
    const labels = {
      watching: 'Watching',
      series: 'Browsing series',
      movies: 'Browsing movies',
      search: 'Searching',
    };
    return syncr.presence().watching('Hulu').details(labels[mode] || context || 'Browsing Hulu').largeImage(LOGO, 'Hulu').build();
  },
};