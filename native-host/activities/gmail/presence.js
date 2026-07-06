/**
 * Syncr Activity: Gmail
 * Privacy-first â€” no subjects, senders, or message content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/gmail/logo.png';

module.exports = {
  id:         'gmail',
  name:       'Gmail',
  clientId:   '1522350158740979843',
  urlPattern: '*://mail.google.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Gmail', logo: LOGO, details: 'Browsing emails' });
    }
    const labels = { composing: 'Composing an email', reading: 'Viewing an email', browsing: 'Browsing emails' };
    return syncr.presence().playing('Gmail').details(labels[mode] || context || 'Using Gmail').largeImage(LOGO, 'Gmail').build();
  },
};
