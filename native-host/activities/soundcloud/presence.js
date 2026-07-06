/**
 * Syncr Activity: SoundCloud
 * Shows track and artist name (public content).
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/soundcloud/logo.png';

function truncate(s, max = 100) {
  const str = String(s ?? '').trim();
  return str.length > max ? `${str.slice(0, max - 1)}\u2026` : str;
}

module.exports = {
  id:         'soundcloud',
  name:       'SoundCloud',
  clientId:   '1522350158740979843',
  urlPattern: '*://soundcloud.com/*',

  formatPresence({ mode, details: rawDetails, context, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'SoundCloud', logo: LOGO, details: 'Browsing SoundCloud' });
    }

    const modeLabel = {
      track:    'Listening on SoundCloud',
      profile:  'Viewing a profile',
      search:   'Searching',
      stream:   'Browsing the stream',
      browsing: 'Using SoundCloud',
    };

    const info    = rawDetails ? truncate(rawDetails) : null;
    const details = (info && mode === 'track') ? info : (context || modeLabel[mode] || 'Using SoundCloud');
    const state   = (info && mode === 'track') ? 'Listening on SoundCloud' : null;

    const builder = syncr.presence()
      .playing('SoundCloud')
      .details(details)
      .largeImage(LOGO, 'SoundCloud');

    if (state) builder.state(state);
    if (pageUrl?.startsWith('https://')) builder.button('Listen on SoundCloud', pageUrl);

    return builder.build();
  },
};
