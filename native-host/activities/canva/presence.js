/**
 * Syncr Activity: Canva
 * Privacy-first â€” no design names or content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/canva/logo.png';

module.exports = {
  id:         'canva',
  name:       'Canva',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.canva.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Canva', logo: LOGO, details: 'Browsing Canva' });
    }
    const labels = { designing: 'Creating a design', brand: 'Using Brand Kit' };
    return syncr.presence().playing('Canva').details(labels[mode] || context || 'Using Canva').largeImage(LOGO, 'Canva').build();
  },
};
