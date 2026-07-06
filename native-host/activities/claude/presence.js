/**
 * Syncr Activity: Claude
 *
 * Privacy-first â€” shows general state only.
 * No conversation titles, prompts, or responses are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/claude/logo.png';

module.exports = {
  id:         'claude',
  name:       'Claude',
  clientId:   '1522350158740979843',
  urlPattern: '*://claude.ai/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Claude',
        logo:    LOGO,
        details: 'Browsing Claude',
      });
    }

    const labels = {
      in_conversation: 'In a conversation',
      new:             'Starting a new chat',
    };

    return syncr.presence()
      .playing('Claude')
      .details(labels[mode] || context || 'Using Claude')
      .largeImage(LOGO, 'Claude')
      .build();
  },
};
