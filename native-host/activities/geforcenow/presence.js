/**
 * Syncr Activity: GeForce NOW
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/geforcenow/logo.png';

module.exports = {
  id:         'geforcenow',
  name:       'GeForce NOW',
  clientId:   '1522350158740979843',
  urlPattern: '*://play.geforcenow.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'GeForce NOW', logo: LOGO, details: 'Using GeForce NOW' });
    }
    const labels = {
      playing: 'Playing a game',
      library: 'Browsing library',
    };
    return syncr.presence().playing('GeForce NOW').details(labels[mode] || context || 'Using GeForce NOW').largeImage(LOGO, 'GeForce NOW').build();
  },
};