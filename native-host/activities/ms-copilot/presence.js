/**
 * Syncr Activity: Microsoft Copilot
 * Privacy-first â€” no conversation content or prompts exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/ms-copilot/logo.png';

module.exports = {
  id:         'ms-copilot',
  name:       'Microsoft Copilot',
  clientId:   '1522350158740979843',
  urlPattern: '*://copilot.microsoft.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Microsoft Copilot', logo: LOGO, details: 'Browsing Copilot' });
    }
    const labels = { chatting: 'Chatting with Copilot' };
    return syncr.presence().playing('Microsoft Copilot').details(labels[mode] || context || 'Using Copilot').largeImage(LOGO, 'Microsoft Copilot').build();
  },
};
