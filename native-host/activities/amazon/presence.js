/**
 * Syncr Activity: Amazon
 *
 * Privacy-first — generic labels only (no product names, prices, or search terms).
 */

module.exports = {
  id:         'amazon',
  name:       'Amazon',
  clientId:   '1522396017578868838',
  urlPattern: '*://www.amazon.com/*',

  formatPresence(data, syncr) {
    const {
      mode,
      context,
      browsing,
      browsingContext,
      pageUrl,
    } = data;

    const label = context || 'Browsing Amazon';

    if (mode === 'search') {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'Amazon',
        logo:    'amazon_logo',
        details: 'Searching for items',
      });
    }

    if (mode === 'viewing_product') {
      const builder = syncr.presence()
        .playing('Amazon')
        .details('Viewing a product')
        .state('Shopping')
        .largeImage('amazon_logo', 'Amazon')
        .smallStatus('shopping', 'Shopping');

      const openUrl = pageUrl?.startsWith('https://') ? pageUrl : 'https://www.amazon.com/';
      builder.button('Open Amazon', openUrl);
      return builder.build();
    }

    if (browsing || mode === 'browsing') {
      const ctx = browsingContext && browsingContext !== 'Amazon'
        ? browsingContext
        : null;
      const details = ctx ? `Browsing ${ctx}` : label;

      const builder = syncr.presence()
        .playing('Amazon')
        .details(details)
        .state('Shopping')
        .largeImage('amazon_logo', 'Amazon')
        .smallStatus('shopping', 'Shopping');

      const openUrl = pageUrl?.startsWith('https://') ? pageUrl : 'https://www.amazon.com/';
      builder.button('Open Amazon', openUrl);
      return builder.build();
    }

    return syncr.browsing({
      type:    syncr.ActivityType.Playing,
      name:    'Amazon',
      logo:    'amazon_logo',
      details: label,
    });
  },
};
