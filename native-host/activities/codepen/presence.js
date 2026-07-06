/**
 * Syncr Activity: CodePen
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/codepen/logo.png';

module.exports = {
  id:         'codepen',
  name:       'CodePen',
  clientId:   '1522350158740979843',
  urlPattern: '*://codepen.io/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'CodePen', logo: LOGO, details: 'Browsing CodePen' });
    }
    const labels = {
      pen: 'Editing a pen',
      explore: 'Exploring pens',
      search: 'Searching',
    };
    return syncr.presence().playing('CodePen').details(labels[mode] || context || 'Browsing CodePen').largeImage(LOGO, 'CodePen').build();
  },
};