/**
 * Syncr Activity: Monday.com
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/monday/logo.png';

module.exports = {
  id:         'monday',
  name:       'Monday.com',
  clientId:   '1522350158740979843',
  urlPattern: '*://*.monday.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Monday.com', logo: LOGO, details: 'Using Monday.com' });
    }
    const labels = {
      board: 'In a board',
      workspace: 'In a workspace',
      docs: 'In a doc',
    };
    return syncr.presence().playing('Monday.com').details(labels[mode] || context || 'Using Monday.com').largeImage(LOGO, 'Monday.com').build();
  },
};