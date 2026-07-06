/**
 * Syncr Activity: Dropbox
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/dropbox/logo.png';

module.exports = {
  id:         'dropbox',
  name:       'Dropbox',
  clientId:   '1522350158740979843',
  urlPattern: '*://dropbox.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Dropbox', logo: LOGO, details: 'Using Dropbox' });
    }
    const labels = {
      folder: 'Browsing a folder',
      shared: 'Viewing shared files',
      photos: 'Browsing photos',
      transfer: 'Sharing a file',
    };
    return syncr.presence().playing('Dropbox').details(labels[mode] || context || 'Using Dropbox').largeImage(LOGO, 'Dropbox').build();
  },
};