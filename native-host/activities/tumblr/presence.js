/**
 * Syncr Activity: Tumblr
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/tumblr/logo.png';

module.exports = {
  id:         'tumblr',
  name:       'Tumblr',
  clientId:   '1522350158740979843',
  urlPattern: '*://tumblr.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Tumblr', logo: LOGO, details: 'Browsing Tumblr' });
    }
    const labels = {
      post: 'Viewing a post',
      explore: 'Exploring',
      search: 'Searching',
    };
    return syncr.presence().watching('Tumblr').details(labels[mode] || context || 'Browsing Tumblr').largeImage(LOGO, 'Tumblr').build();
  },
};