/**
 * Syncr Activity: Mistral
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/mistral/logo.png';

module.exports = {
  id:         'mistral',
  name:       'Mistral',
  clientId:   '1522350158740979843',
  urlPattern: '*://chat.mistral.ai/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Mistral', logo: LOGO, details: 'Browsing Mistral' });
    }
    const labels = {
      chatting: 'In a conversation',
    };
    return syncr.presence().playing('Mistral').details(labels[mode] || context || 'Browsing Mistral').largeImage(LOGO, 'Mistral').build();
  },
};