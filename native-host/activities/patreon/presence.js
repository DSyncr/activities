/**
 * Syncr Activity: Patreon
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/patreon/logo.png';

module.exports = {
  id:         'patreon',
  name:       'Patreon',
  clientId:   '1522350158740979843',
  urlPattern: '*://patreon.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Patreon', logo: LOGO, details: 'Browsing Patreon' });
    }
    const labels = {
      creator: 'Viewing a creator',
      post: 'Reading a post',
      collection: 'Browsing a collection',
      explore: 'Exploring',
      membership: 'Managing membership',
    };
    return syncr.presence().watching('Patreon').details(labels[mode] || context || 'Browsing Patreon').largeImage(LOGO, 'Patreon').build();
  },
};