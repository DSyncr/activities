/**
 * Syncr Activity: Disney+
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/disney-plus/logo.png';

module.exports = {
  id:         'disney-plus',
  name:       'Disney+',
  clientId:   '1522350158740979843',
  urlPattern: '*://disneyplus.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Disney+', logo: LOGO, details: 'Browsing Disney+' });
    }
    const labels = {
      watching: 'Watching',
      series: 'Browsing series',
      movies: 'Browsing movies',
      search: 'Searching',
    };
    return syncr.presence().watching('Disney+').details(labels[mode] || context || 'Browsing Disney+').largeImage(LOGO, 'Disney+').build();
  },
};