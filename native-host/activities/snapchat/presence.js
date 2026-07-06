/**
 * Syncr Activity: Snapchat
 *
 * Privacy-first â€” shows general state only.
 * No contact names or snap content are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/snapchat/logo.png';

module.exports = {
  id:         'snapchat',
  name:       'Snapchat',
  clientId:   '1522350158740979843',
  urlPattern: '*://web.snapchat.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Snapchat',
        logo:    LOGO,
        details: 'Using Snapchat',
      });
    }

    return syncr.presence()
      .playing('Snapchat')
      .details(context || 'In a conversation')
      .largeImage(LOGO, 'Snapchat')
      .build();
  },
};
