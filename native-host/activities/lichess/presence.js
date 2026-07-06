/**
 * Syncr Activity: Lichess
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/lichess/logo.png';

module.exports = {
  id:         'lichess',
  name:       'Lichess',
  clientId:   '1522350158740979843',
  urlPattern: '*://lichess.org/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Lichess', logo: LOGO, details: 'Browsing Lichess' });
    }
    const labels = {
      game: 'Playing a game',
      puzzles: 'Solving puzzles',
      analysis: 'Analyzing a game',
      tournament: 'In a tournament',
      study: 'Studying',
      learn: 'Learning',
    };
    return syncr.presence().playing('Lichess').details(labels[mode] || context || 'Browsing Lichess').largeImage(LOGO, 'Lichess').build();
  },
};