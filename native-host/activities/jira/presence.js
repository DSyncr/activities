/**
 * Syncr Activity: Jira
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/jira/logo.png';

module.exports = {
  id:         'jira',
  name:       'Jira',
  clientId:   '1522350158740979843',
  urlPattern: '*://*.atlassian.net/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Jira', logo: LOGO, details: 'Using Jira' });
    }
    const labels = {
      issue: 'Viewing an issue',
      board: 'Viewing a board',
      project: 'In a project',
    };
    return syncr.presence().playing('Jira').details(labels[mode] || context || 'Using Jira').largeImage(LOGO, 'Jira').build();
  },
};