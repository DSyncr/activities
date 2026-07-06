/**
 * Syncr Activity: Medium
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/medium/logo.png';

module.exports = {
  id:         'medium',
  name:       'Medium',
  clientId:   '1522350158740979843',
  urlPattern: '*://medium.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Medium', logo: LOGO, details: 'Browsing Medium' });
    }
    const labels = {
      article: 'Reading an article',
      publication: 'Browsing a publication',
      search: 'Searching',
      tags: 'Browsing tags',
    };
    return syncr.presence().watching('Medium').details(labels[mode] || context || 'Browsing Medium').largeImage(LOGO, 'Medium').build();
  },
};