/**
 * Syncr Activity: itch.io
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/itch-io/logo.png';

module.exports = {
  id:         'itch-io',
  name:       'itch.io',
  clientId:   '1522350158740979843',
  urlPattern: '*://itch.io/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'itch.io', logo: LOGO, details: 'Browsing itch.io' });
    }
    const labels = {
      game: 'Viewing a game',
      browse: 'Browsing games',
      sale: 'Browsing sales',
      jams: 'In a game jam',
      devlog: 'Reading a devlog',
    };
    return syncr.presence().watching('itch.io').details(labels[mode] || context || 'Browsing itch.io').largeImage(LOGO, 'itch.io').build();
  },
};