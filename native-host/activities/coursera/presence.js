/**
 * Syncr Activity: Coursera
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/coursera/logo.png';

module.exports = {
  id:         'coursera',
  name:       'Coursera',
  clientId:   '1522350158740979843',
  urlPattern: '*://coursera.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Coursera', logo: LOGO, details: 'Browsing Coursera' });
    }
    const labels = {
      lecture: 'Watching a lecture',
      quiz: 'Doing a quiz',
      programming: 'Working on an assignment',
      course: 'Browsing a course',
      degrees: 'Browsing degrees',
    };
    return syncr.presence().watching('Coursera').details(labels[mode] || context || 'Browsing Coursera').largeImage(LOGO, 'Coursera').build();
  },
};