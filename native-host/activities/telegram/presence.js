/**
 * Syncr Activity: Telegram
 *
 * Privacy-first â€” shows general state only.
 * No contact names, group names, or message content are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/telegram/logo.png';

module.exports = {
  id:         'telegram',
  name:       'Telegram',
  clientId:   '1522350158740979843',
  urlPattern: '*://web.telegram.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Telegram',
        logo:    LOGO,
        details: 'Browsing Telegram',
      });
    }

    return syncr.presence()
      .playing('Telegram')
      .details(context || 'In a conversation')
      .largeImage(LOGO, 'Telegram')
      .build();
  },
};
