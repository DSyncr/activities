/**
 * Syncr Activity: Perplexity
 *
 * Privacy-first â€” shows general state only.
 * No search queries or answer content are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/perplexity/logo.png';

module.exports = {
  id:         'perplexity',
  name:       'Perplexity',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.perplexity.ai/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Perplexity',
        logo:    LOGO,
        details: 'Browsing Perplexity',
      });
    }

    return syncr.presence()
      .playing('Perplexity')
      .details(context || 'Reading an answer')
      .largeImage(LOGO, 'Perplexity')
      .build();
  },
};
