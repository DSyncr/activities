/**
 * Syncr Activity: Trello
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/trello/logo.png';

module.exports = {
  id:         'trello',
  name:       'Trello',
  clientId:   '1522350158740979843',
  urlPattern: '*://trello.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Trello', logo: LOGO, details: 'Using Trello' });
    }
    const labels = {
      card: 'Viewing a card',
      board: 'In a board',
      workspace: 'In a workspace',
      search: 'Searching',
    };
    return syncr.presence().playing('Trello').details(labels[mode] || context || 'Using Trello').largeImage(LOGO, 'Trello').build();
  },
};