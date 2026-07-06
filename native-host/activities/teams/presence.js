/**
 * Syncr Activity: Microsoft Teams
 * Privacy-first â€” no meeting names, channel names, or message content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/teams/logo.png';

module.exports = {
  id:         'teams',
  name:       'Microsoft Teams',
  clientId:   '1522350158740979843',
  urlPattern: '*://teams.microsoft.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Microsoft Teams', logo: LOGO, details: 'Browsing Teams' });
    }
    const labels = { meeting: 'In a meeting', chat: 'In a chat' };
    return syncr.presence().playing('Microsoft Teams').details(labels[mode] || context || 'Using Teams').largeImage(LOGO, 'Microsoft Teams').build();
  },
};
