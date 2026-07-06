/**
 * Syncr Activity: Instagram
 * Privacy-first â€” no usernames, captions, or post content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/instagram/logo.png';

module.exports = {
  id:         'instagram',
  name:       'Instagram',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.instagram.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Instagram', logo: LOGO, details: 'Browsing Instagram' });
    }
    const labels = {
      dm:       'In direct messages',
      stories:  'Watching stories',
      reels:    'Watching Reels',
      post:     'Viewing a post',
      explore:  'Browsing Explore',
    };
    return syncr.presence().watching('Instagram').details(labels[mode] || context || 'Using Instagram').largeImage(LOGO, 'Instagram').build();
  },
};
