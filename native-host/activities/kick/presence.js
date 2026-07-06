/**
 * Syncr Activity: Kick
 * Shows streamer name for live streams (public content).
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/kick/logo.png';

module.exports = {
  id:         'kick',
  name:       'Kick',
  clientId:   '1522350158740979843',
  urlPattern: '*://kick.com/*',

  formatPresence({ mode, browsing, streamer, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Kick', logo: LOGO, details: 'Browsing Kick' });
    }

    if (mode === 'watching') {
      const builder = syncr.presence()
        .watching('Kick')
        .details(streamer ? `Watching ${streamer}` : 'Watching a stream')
        .state('ðŸ”´ Live')
        .largeImage(LOGO, 'Kick');
      if (pageUrl?.startsWith('https://')) builder.button('Watch on Kick', pageUrl);
      return builder.build();
    }

    const labels = { browse_cat: 'Browsing a category', clips: 'Watching clips' };
    return syncr.presence().watching('Kick').details(labels[mode] || 'Using Kick').largeImage(LOGO, 'Kick').build();
  },
};
