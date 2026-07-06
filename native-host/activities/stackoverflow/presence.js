/**
 * Syncr Activity: Stack Overflow
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/stackoverflow/logo.png';

module.exports = {
  id:         'stackoverflow',
  name:       'Stack Overflow',
  clientId:   '1522350158740979843',
  urlPattern: '*://stackoverflow.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Stack Overflow', logo: LOGO, details: 'Browsing Stack Overflow' });
    }
    const labels = {
      question: 'Viewing a question',
      ask: 'Asking a question',
      tags: 'Browsing tags',
      users: 'Viewing a profile',
    };
    return syncr.presence().watching('Stack Overflow').details(labels[mode] || context || 'Browsing Stack Overflow').largeImage(LOGO, 'Stack Overflow').build();
  },
};