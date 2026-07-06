/**
 * Syncr Activity: ArtStation
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/artstation/logo.png';

module.exports = {
  id:         'artstation',
  name:       'ArtStation',
  clientId:   '1522350158740979843',
  urlPattern: '*://artstation.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'ArtStation', logo: LOGO, details: 'Browsing ArtStation' });
    }
    const labels = {
      project: 'Viewing a project',
      jobs: 'Browsing jobs',
      explore: 'Exploring art',
      learning: 'In ArtStation Learning',
    };
    return syncr.presence().watching('ArtStation').details(labels[mode] || context || 'Browsing ArtStation').largeImage(LOGO, 'ArtStation').build();
  },
};