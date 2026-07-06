/**
 * Syncr Activity: ConContrl
 * Convention management software by Furverse.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/concontrl/logo.png';

module.exports = {
  id:         'concontrl',
  name:       'ConContrl',
  clientId:   '1522350158740979843',
  urlPattern: '*://concontrl.app/*',

  formatPresence({ mode, context, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'ConContrl', logo: LOGO, details: 'Browsing ConContrl' });
    }

    const labels = {
      dashboard:     'On the dashboard',
      registrations: 'Managing registrations',
      vendors:       'Managing vendors',
      panels:        'Managing panels',
      staff:         'Managing staff',
      using:         'Using ConContrl',
    };

    const builder = syncr.presence()
      .playing('ConContrl')
      .details(labels[mode] || context || 'Using ConContrl')
      .largeImage(LOGO, 'ConContrl');

    if (pageUrl?.startsWith('https://')) builder.button('Open ConContrl', pageUrl);

    return builder.build();
  },
};
