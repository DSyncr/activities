/**
 * Syncr Activity: DeviantArt
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/deviantart/logo.png';

module.exports = {
  id:         'deviantart',
  name:       'DeviantArt',
  clientId:   '1522350158740979843',
  urlPattern: '*://deviantart.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'DeviantArt', logo: LOGO, details: 'Browsing DeviantArt' });
    }
    const labels = {
      artwork: 'Viewing artwork',
      search: 'Searching',
      explore: 'Exploring art',
    };
    return syncr.presence().watching('DeviantArt').details(labels[mode] || context || 'Browsing DeviantArt').largeImage(LOGO, 'DeviantArt').build();
  },
};