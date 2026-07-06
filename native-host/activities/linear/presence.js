/**
 * Syncr Activity: Linear
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/linear/logo.png';

module.exports = {
  id:         'linear',
  name:       'Linear',
  clientId:   '1522350158740979843',
  urlPattern: '*://linear.app/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Linear', logo: LOGO, details: 'Using Linear' });
    }
    const labels = {
      issue: 'Viewing an issue',
      project: 'Viewing a project',
      inbox: 'In inbox',
    };
    return syncr.presence().playing('Linear').details(labels[mode] || context || 'Using Linear').largeImage(LOGO, 'Linear').build();
  },
};