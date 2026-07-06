/**
 * Syncr Activity: Poe
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/poe/logo.png';

module.exports = {
  id:         'poe',
  name:       'Poe',
  clientId:   '1522350158740979843',
  urlPattern: '*://poe.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Poe', logo: LOGO, details: 'Browsing Poe' });
    }
    const labels = {
      chatting: 'In a conversation',
    };
    return syncr.presence().playing('Poe').details(labels[mode] || context || 'Browsing Poe').largeImage(LOGO, 'Poe').build();
  },
};