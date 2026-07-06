/**
 * Syncr Activity: Miro
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/miro/logo.png';

module.exports = {
  id:         'miro',
  name:       'Miro',
  clientId:   '1522350158740979843',
  urlPattern: '*://miro.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Miro', logo: LOGO, details: 'Using Miro' });
    }
    const labels = {
      board: 'In a board',
      template: 'Using a template',
    };
    return syncr.presence().playing('Miro').details(labels[mode] || context || 'Using Miro').largeImage(LOGO, 'Miro').build();
  },
};