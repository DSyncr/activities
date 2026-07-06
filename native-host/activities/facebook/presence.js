/**
 * Syncr Activity: Facebook
 * Privacy-first â€” no names, post content, or personal data exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/facebook/logo.png';

module.exports = {
  id:         'facebook',
  name:       'Facebook',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.facebook.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Facebook', logo: LOGO, details: 'Browsing Facebook' });
    }
    const labels = {
      messages:    'In messages',
      marketplace: 'Browsing Marketplace',
      watch:       'Watching a video',
      groups:      'Browsing Groups',
      events:      'Browsing Events',
    };
    return syncr.presence().watching('Facebook').details(labels[mode] || context || 'Using Facebook').largeImage(LOGO, 'Facebook').build();
  },
};
