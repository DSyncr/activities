/**
 * Syncr Activity: Khan Academy
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/khanacademy/logo.png';

module.exports = {
  id:         'khanacademy',
  name:       'Khan Academy',
  clientId:   '1522350158740979843',
  urlPattern: '*://khanacademy.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Khan Academy', logo: LOGO, details: 'Browsing Khan Academy' });
    }
    const labels = {
      exercise: 'Doing an exercise',
      video: 'Watching a lesson',
      article: 'Reading an article',
      course: 'In a course',
    };
    return syncr.presence().watching('Khan Academy').details(labels[mode] || context || 'Browsing Khan Academy').largeImage(LOGO, 'Khan Academy').build();
  },
};