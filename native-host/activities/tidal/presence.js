/**
 * Syncr Activity: Tidal
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/tidal/logo.png';

module.exports = {
  id:         'tidal',
  name:       'Tidal',
  clientId:   '1522350158740979843',
  urlPattern: '*://listen.tidal.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Tidal', logo: LOGO, details: 'Browsing Tidal' });
    }
    const labels = {
      track: 'Listening to a track',
      album: 'Browsing an album',
      artist: 'Browsing an artist',
      playlist: 'In a playlist',
    };
    return syncr.presence().playing('Tidal').details(labels[mode] || context || 'Browsing Tidal').largeImage(LOGO, 'Tidal').build();
  },
};