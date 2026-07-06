/**
 * Syncr Activity: Hacker News
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/hackernews/logo.png';

module.exports = {
  id:         'hackernews',
  name:       'Hacker News',
  clientId:   '1522350158740979843',
  urlPattern: '*://news.ycombinator.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Hacker News', logo: LOGO, details: 'Browsing Hacker News' });
    }
    const labels = {
      item: 'Reading a story',
      user: 'Viewing a profile',
      newest: 'Browsing newest',
      show: 'Browsing Show HN',
      ask: 'Browsing Ask HN',
      jobs: 'Browsing jobs',
    };
    return syncr.presence().watching('Hacker News').details(labels[mode] || context || 'Browsing Hacker News').largeImage(LOGO, 'Hacker News').build();
  },
};