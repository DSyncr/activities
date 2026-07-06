/**
 * Syncr Activity: Google Docs / Sheets / Slides / Forms
 * Privacy-first â€” shows which app is open, never document names or content.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/google-docs/logo.png';

module.exports = {
  id:         'google-docs',
  name:       'Google Docs',
  clientId:   '1522350158740979843',
  urlPattern: '*://docs.google.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Google Docs', logo: LOGO, details: 'Browsing Docs' });
    }
    const labels = {
      docs:      'Editing a document',
      sheets:    'Working on a spreadsheet',
      slides:    'Editing a presentation',
      forms:     'Working on a form',
      drawings:  'Working on a drawing',
    };
    return syncr.presence().playing('Google Docs').details(labels[mode] || context || 'Using Google Docs').largeImage(LOGO, 'Google Docs').build();
  },
};
