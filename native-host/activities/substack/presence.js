/**
 * Syncr Activity: Substack
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/substack/logo.png';

module.exports = {
  id:         'substack',
  name:       'Substack',
  clientId:   '1522350158740979843',
  urlPattern: '*://*.substack.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Substack', logo: LOGO, details: 'Browsing Substack' });
    }
    const labels = {
      post: 'Reading a post',
      archive: 'Browsing archive',
      podcast: 'Listening to a podcast',
    };
    return syncr.presence().watching('Substack').details(labels[mode] || context || 'Browsing Substack').largeImage(LOGO, 'Substack').build();
  },
};