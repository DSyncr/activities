/**
 * Syncr Activity: Grok
 *
 * Privacy-first â€” shows general state only.
 * No conversation content or prompts are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/grok/logo.png';

module.exports = {
  id:         'grok',
  name:       'Grok',
  clientId:   '1522350158740979843',
  urlPattern: '*://grok.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Grok',
        logo:    LOGO,
        details: 'Browsing Grok',
      });
    }

    return syncr.presence()
      .playing('Grok')
      .details(context || 'Chatting with Grok')
      .largeImage(LOGO, 'Grok')
      .build();
  },
};
