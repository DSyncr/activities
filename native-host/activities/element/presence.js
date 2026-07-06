/**
 * Syncr Activity: Element (Matrix client)
 *
 * Detected via #matrixchat â€” covers app.element.io and self-hosted Element instances.
 * No room names, usernames, or message content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/element/logo.png';

module.exports = {
  id:         'element',
  name:       'Element',
  clientId:   '1522350158740979843',
  urlPattern: '*://app.element.io/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Element', logo: LOGO, details: 'Browsing Element' });
    }
    const labels = {
      room:     'In a room',
      space:    'Browsing a space',
      browsing: 'Browsing Element',
    };
    return syncr.presence().playing('Element').details(labels[mode] || context || 'Using Element').largeImage(LOGO, 'Element').build();
  },
};
