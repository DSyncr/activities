/**
 * Syncr Activity: freeCodeCamp
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/freecodecamp/logo.png';

module.exports = {
  id:         'freecodecamp',
  name:       'freeCodeCamp',
  clientId:   '1522350158740979843',
  urlPattern: '*://freecodecamp.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'freeCodeCamp', logo: LOGO, details: 'Using freeCodeCamp' });
    }
    const labels = {
      challenge: 'Doing a challenge',
      article: 'Reading an article',
      forum: 'In the forum',
      certifications: 'Viewing certifications',
    };
    return syncr.presence().playing('freeCodeCamp').details(labels[mode] || context || 'Using freeCodeCamp').largeImage(LOGO, 'freeCodeCamp').build();
  },
};