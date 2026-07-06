/**
 * Syncr Activity: Behance
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/behance/logo.png';

module.exports = {
  id:         'behance',
  name:       'Behance',
  clientId:   '1522350158740979843',
  urlPattern: '*://behance.net/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Behance', logo: LOGO, details: 'Browsing Behance' });
    }
    const labels = {
      project: 'Viewing a project',
      search: 'Searching',
      jobs: 'Browsing jobs',
    };
    return syncr.presence().watching('Behance').details(labels[mode] || context || 'Browsing Behance').largeImage(LOGO, 'Behance').build();
  },
};