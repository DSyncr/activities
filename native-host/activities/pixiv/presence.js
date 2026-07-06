/**
 * Syncr Activity: Pixiv
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/pixiv/logo.png';

module.exports = {
  id:         'pixiv',
  name:       'Pixiv',
  clientId:   '1522350158740979843',
  urlPattern: '*://pixiv.net/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Pixiv', logo: LOGO, details: 'Browsing Pixiv' });
    }
    const labels = {
      artwork: 'Viewing artwork',
      user: 'Viewing a profile',
      ranking: 'Browsing rankings',
      novel: 'Reading a novel',
    };
    return syncr.presence().watching('Pixiv').details(labels[mode] || context || 'Browsing Pixiv').largeImage(LOGO, 'Pixiv').build();
  },
};