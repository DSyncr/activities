/**
 * Syncr Activity: Outlook
 * Privacy-first â€” no subjects, senders, or message content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/outlook/logo.png';

module.exports = {
  id:         'outlook',
  name:       'Outlook',
  clientId:   '1522350158740979843',
  urlPattern: '*://outlook.live.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Outlook', logo: LOGO, details: 'Browsing emails' });
    }
    const labels = { composing: 'Composing an email', reading: 'Viewing an email', browsing: 'Browsing emails' };
    return syncr.presence().playing('Outlook').details(labels[mode] || context || 'Using Outlook').largeImage(LOGO, 'Outlook').build();
  },
};
