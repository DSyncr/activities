/**
 * Syncr Activity: Rocket.Chat (all instances)
 *
 * Detected via meta[name='application-name'] or #rocketchat-root.
 * No channel names, workspace names, or message content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/rocket-chat/logo.png';

module.exports = {
  id:         'rocket-chat',
  name:       'Rocket.Chat',
  clientId:   '1522350158740979843',
  urlPattern: '*://cloud.rocket.chat/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Rocket.Chat', logo: LOGO, details: 'Browsing Rocket.Chat' });
    }
    const labels = { channel: 'In a channel', using: 'Using Rocket.Chat' };
    return syncr.presence().playing('Rocket.Chat').details(labels[mode] || context || 'Using Rocket.Chat').largeImage(LOGO, 'Rocket.Chat').build();
  },
};
