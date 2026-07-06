/**
 * Syncr Activity: Revolt
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/revolt/logo.png';

module.exports = {
  id:         'revolt',
  name:       'Revolt',
  clientId:   '1522350158740979843',
  urlPattern: '*://app.revolt.chat/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Revolt', logo: LOGO, details: 'Using Revolt' });
    }
    const labels = {
      channel: 'In a channel',
      server: 'In a server',
      dm: 'In a direct message',
    };
    return syncr.presence().playing('Revolt').details(labels[mode] || context || 'Using Revolt').largeImage(LOGO, 'Revolt').build();
  },
};