/**
 * Syncr Activity: Apple Music
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/apple-music/logo.png';

module.exports = {
  id:         'apple-music',
  name:       'Apple Music',
  clientId:   '1522350158740979843',
  urlPattern: '*://music.apple.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Apple Music', logo: LOGO, details: 'Browsing Apple Music' });
    }
    const labels = {
      album: 'Browsing an album',
      artist: 'Browsing an artist',
      playlist: 'In a playlist',
      search: 'Searching',
    };
    return syncr.presence().playing('Apple Music').details(labels[mode] || context || 'Browsing Apple Music').largeImage(LOGO, 'Apple Music').build();
  },
};