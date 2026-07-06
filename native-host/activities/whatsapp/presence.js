/**
 * Syncr Activity: WhatsApp
 *
 * Privacy-first â€” shows general state only.
 * No contact names, group names, or message content are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/whatsapp/logo.png';

module.exports = {
  id:         'whatsapp',
  name:       'WhatsApp',
  clientId:   '1522350158740979843',
  urlPattern: '*://web.whatsapp.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'WhatsApp',
        logo:    LOGO,
        details: 'Browsing WhatsApp',
      });
    }

    return syncr.presence()
      .playing('WhatsApp')
      .details(context || 'In a conversation')
      .largeImage(LOGO, 'WhatsApp')
      .build();
  },
};
