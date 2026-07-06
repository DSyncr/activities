/**
 * Syncr Activity: Google Drive
 * Privacy-first â€” no file names or content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/google-drive/logo.png';

module.exports = {
  id:         'google-drive',
  name:       'Google Drive',
  clientId:   '1522350158740979843',
  urlPattern: '*://drive.google.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Google Drive', logo: LOGO, details: 'Browsing Drive' });
    }
    const labels = { folder: 'Browsing a folder', shared: 'Browsing Shared Drives', shared_me: 'Browsing Shared with Me', trash: 'Browsing Trash', drive: 'Browsing Drive' };
    return syncr.presence().playing('Google Drive').details(labels[mode] || context || 'Using Drive').largeImage(LOGO, 'Google Drive').build();
  },
};
