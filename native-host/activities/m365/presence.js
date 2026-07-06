/**
 * Syncr Activity: Microsoft 365
 * Privacy-first â€” shows which app is open, never document names or content.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/m365/logo.png';

module.exports = {
  id:         'm365',
  name:       'Microsoft 365',
  clientId:   '1522350158740979843',
  urlPattern: '*://microsoft365.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode || mode === 'browsing') {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Microsoft 365', logo: LOGO, details: 'Using Microsoft 365' });
    }
    const labels = {
      word:        'Using Word',
      excel:       'Using Excel',
      powerpoint:  'Using PowerPoint',
      onenote:     'Using OneNote',
    };
    return syncr.presence().playing('Microsoft 365').details(labels[mode] || context || 'Using Microsoft 365').largeImage(LOGO, 'Microsoft 365').build();
  },
};
