/**
 * Syncr Activity: Deezer
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/deezer/logo.png';

module.exports = {
  id:         'deezer',
  name:       'Deezer',
  clientId:   '1522350158740979843',
  urlPattern: '*://deezer.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Deezer', logo: LOGO, details: 'Browsing Deezer' });
    }
    const labels = {
      track: 'Listening to a track',
      album: 'Browsing an album',
      artist: 'Browsing an artist',
      playlist: 'In a playlist',
      search: 'Searching',
    };
    return syncr.presence().playing('Deezer').details(labels[mode] || context || 'Browsing Deezer').largeImage(LOGO, 'Deezer').build();
  },
};