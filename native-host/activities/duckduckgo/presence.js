/**
 * Syncr Activity: DuckDuckGo
 *
 * Privacy-first â€” shows general state only.
 * Search queries are never exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/duckduckgo/logo.png';

module.exports = {
  id:         'duckduckgo',
  name:       'DuckDuckGo',
  clientId:   '1522350158740979843',
  urlPattern: '*://duckduckgo.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'DuckDuckGo',
        logo:    LOGO,
        details: 'Browsing DuckDuckGo',
      });
    }

    return syncr.presence()
      .playing('DuckDuckGo')
      .details(context || 'Searching')
      .largeImage(LOGO, 'DuckDuckGo')
      .build();
  },
};
