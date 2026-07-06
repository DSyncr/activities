/**
 * Syncr Activity: Notion
 * Privacy-first â€” no page titles or content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/notion/logo.png';

module.exports = {
  id:         'notion',
  name:       'Notion',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.notion.so/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Notion', logo: LOGO, details: 'Browsing Notion' });
    }
    const labels = { editing: 'Editing a page' };
    return syncr.presence().playing('Notion').details(labels[mode] || context || 'Using Notion').largeImage(LOGO, 'Notion').build();
  },
};
