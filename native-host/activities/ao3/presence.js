/**
 * Syncr Activity: AO3
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/ao3/logo.png';

module.exports = {
  id:         'ao3',
  name:       'AO3',
  clientId:   '1522350158740979843',
  urlPattern: '*://archiveofourown.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'AO3', logo: LOGO, details: 'Browsing AO3' });
    }
    const labels = {
      work: 'Reading a work',
      bookmarks: 'Browsing bookmarks',
      collections: 'Browsing collections',
      search: 'Searching',
    };
    return syncr.presence().watching('AO3').details(labels[mode] || context || 'Browsing AO3').largeImage(LOGO, 'AO3').build();
  },
};