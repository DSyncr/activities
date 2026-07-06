/**
 * Syncr Activity: Goodreads
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/goodreads/logo.png';

module.exports = {
  id:         'goodreads',
  name:       'Goodreads',
  clientId:   '1522350158740979843',
  urlPattern: '*://goodreads.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Goodreads', logo: LOGO, details: 'Browsing Goodreads' });
    }
    const labels = {
      book: 'Viewing a book',
      shelf: 'Viewing a shelf',
      author: 'Viewing an author',
      search: 'Searching',
      lists: 'Browsing lists',
    };
    return syncr.presence().watching('Goodreads').details(labels[mode] || context || 'Browsing Goodreads').largeImage(LOGO, 'Goodreads').build();
  },
};