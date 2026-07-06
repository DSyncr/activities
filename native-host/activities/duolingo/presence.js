/**
 * Syncr Activity: Duolingo
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/duolingo/logo.png';

module.exports = {
  id:         'duolingo',
  name:       'Duolingo',
  clientId:   '1522350158740979843',
  urlPattern: '*://duolingo.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Duolingo', logo: LOGO, details: 'Using Duolingo' });
    }
    const labels = {
      lesson: 'Doing a lesson',
      practice: 'Practicing',
      story: 'Reading a story',
      leaderboard: 'Viewing leaderboard',
      profile: 'Viewing a profile',
    };
    return syncr.presence().playing('Duolingo').details(labels[mode] || context || 'Using Duolingo').largeImage(LOGO, 'Duolingo').build();
  },
};