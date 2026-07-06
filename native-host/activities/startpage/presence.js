/**
 * Syncr Activity: Startpage
 *
 * Privacy-first â€” shows general state only.
 * Search queries are never exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/startpage/logo.png';

module.exports = {
  id:         'startpage',
  name:       'Startpage',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.startpage.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Startpage',
        logo:    LOGO,
        details: 'Browsing Startpage',
      });
    }

    return syncr.presence()
      .playing('Startpage')
      .details(context || 'Searching')
      .largeImage(LOGO, 'Startpage')
      .build();
  },
};
