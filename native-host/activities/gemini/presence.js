/**
 * Syncr Activity: Google Gemini
 * Privacy-first â€” no conversation content or prompts exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/gemini/logo.png';

module.exports = {
  id:         'gemini',
  name:       'Gemini',
  clientId:   '1522350158740979843',
  urlPattern: '*://gemini.google.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Gemini', logo: LOGO, details: 'Browsing Gemini' });
    }
    const labels = { chatting: 'In a conversation' };
    return syncr.presence().playing('Gemini').details(labels[mode] || context || 'Using Gemini').largeImage(LOGO, 'Gemini').build();
  },
};
