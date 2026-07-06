/**
 * Syncr Activity: Plex
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/plex/logo.png';

module.exports = {
  id:         'plex',
  name:       'Plex',
  clientId:   '1522350158740979843',
  urlPattern: '*://app.plex.tv/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Plex', logo: LOGO, details: 'Browsing Plex' });
    }
    const labels = {
      watching: 'Watching',
      movies: 'Browsing movies',
      shows: 'Browsing TV shows',
      music: 'Browsing music',
    };
    return syncr.presence().watching('Plex').details(labels[mode] || context || 'Browsing Plex').largeImage(LOGO, 'Plex').build();
  },
};