/**
 * Syncr Activity: Furverse
 * Studio behind ConContrl and convention community tooling.
 */

const LOGO    = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/furverse/logo.png';
const SITE    = 'https://furverse.io/';

module.exports = {
  id:         'furverse',
  name:       'Furverse',
  clientId:   '1522350158740979843',
  urlPattern: '*://furverse.io/*',

  formatPresence({ mode, context, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Furverse', logo: LOGO, details: 'Browsing Furverse' });
    }

    const labels = {
      projects: 'Browsing projects',
      team:     'Viewing the team',
      privacy:  'Reading privacy policy',
      blog:     'Reading the blog',
      browsing: 'Browsing Furverse',
    };

    const builder = syncr.presence()
      .watching('Furverse')
      .details(labels[mode] || context || 'Browsing Furverse')
      .largeImage(LOGO, 'Furverse');

    builder.button('Visit Furverse', pageUrl?.startsWith('https://') ? pageUrl : SITE);

    return builder.build();
  },
};
