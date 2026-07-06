/**
 * Syncr Activity: Threads
 * Privacy-first â€” no handles, post content, or personal data exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/threads/logo.png';

module.exports = {
  id:         'threads',
  name:       'Threads',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.threads.net/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Threads', logo: LOGO, details: 'Browsing Threads' });
    }
    const labels = { post: 'Viewing a thread', search: 'Searching' };
    return syncr.presence().watching('Threads').details(labels[mode] || context || 'Using Threads').largeImage(LOGO, 'Threads').build();
  },
};
