/**
 * Syncr Activity: Vimeo
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/vimeo/logo.png';

module.exports = {
  id:         'vimeo',
  name:       'Vimeo',
  clientId:   '1522350158740979843',
  urlPattern: '*://vimeo.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Vimeo', logo: LOGO, details: 'Browsing Vimeo' });
    }
    const labels = {
      video: 'Watching a video',
      channel: 'Browsing a channel',
      groups: 'Browsing groups',
    };
    return syncr.presence().watching('Vimeo').details(labels[mode] || context || 'Browsing Vimeo').largeImage(LOGO, 'Vimeo').build();
  },
};