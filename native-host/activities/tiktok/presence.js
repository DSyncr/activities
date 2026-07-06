/**
 * Syncr Activity: TikTok
 * Privacy-first â€” no video titles, usernames, or content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/tiktok/logo.png';

module.exports = {
  id:         'tiktok',
  name:       'TikTok',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.tiktok.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'TikTok', logo: LOGO, details: 'Browsing TikTok' });
    }
    const labels = { video: 'Watching a video', live: 'Watching a live stream', feed: 'Browsing feed' };
    return syncr.presence().watching('TikTok').details(labels[mode] || context || 'Using TikTok').largeImage(LOGO, 'TikTok').build();
  },
};
