/**
 * Syncr Activity: Google Meet
 * Privacy-first â€” no meeting names or participant info exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/google-meet/logo.png';

module.exports = {
  id:         'google-meet',
  name:       'Google Meet',
  clientId:   '1522350158740979843',
  urlPattern: '*://meet.google.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Google Meet', logo: LOGO, details: 'Browsing Meet' });
    }
    const labels = { call: 'In a video call', joining: 'Joining a call' };
    return syncr.presence().playing('Google Meet').details(labels[mode] || context || 'Using Google Meet').largeImage(LOGO, 'Google Meet').build();
  },
};
