/**
 * Syncr Activity: Dribbble
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/dribbble/logo.png';

module.exports = {
  id:         'dribbble',
  name:       'Dribbble',
  clientId:   '1522350158740979843',
  urlPattern: '*://dribbble.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Dribbble', logo: LOGO, details: 'Browsing Dribbble' });
    }
    const labels = {
      shot: 'Viewing a shot',
      search: 'Searching',
      jobs: 'Browsing jobs',
    };
    return syncr.presence().watching('Dribbble').details(labels[mode] || context || 'Browsing Dribbble').largeImage(LOGO, 'Dribbble').build();
  },
};