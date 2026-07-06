/**
 * Syncr Activity: Replit
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/replit/logo.png';

module.exports = {
  id:         'replit',
  name:       'Replit',
  clientId:   '1522350158740979843',
  urlPattern: '*://replit.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Replit', logo: LOGO, details: 'Browsing Replit' });
    }
    const labels = {
      repl: 'Editing a Repl',
      create: 'Creating a Repl',
      templates: 'Browsing templates',
    };
    return syncr.presence().playing('Replit').details(labels[mode] || context || 'Browsing Replit').largeImage(LOGO, 'Replit').build();
  },
};