/**
 * Syncr Activity: Chess.com
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/chess-com/logo.png';

module.exports = {
  id:         'chess-com',
  name:       'Chess.com',
  clientId:   '1522350158740979843',
  urlPattern: '*://chess.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Chess.com', logo: LOGO, details: 'Browsing Chess.com' });
    }
    const labels = {
      game: 'Playing a game',
      live: 'Playing live chess',
      puzzles: 'Solving puzzles',
      analysis: 'Analyzing a game',
      learn: 'Learning chess',
      openings: 'Studying openings',
    };
    return syncr.presence().playing('Chess.com').details(labels[mode] || context || 'Browsing Chess.com').largeImage(LOGO, 'Chess.com').build();
  },
};