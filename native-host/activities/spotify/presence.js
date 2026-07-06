/**
 * Syncr Activity: Spotify Web Player
 * Shows track/artist/album name (public content, same as Spotify's own Discord integration).
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/spotify/logo.png';

function truncate(s, max = 100) {
  const str = String(s ?? '').trim();
  return str.length > max ? `${str.slice(0, max - 1)}\u2026` : str;
}

module.exports = {
  id:         'spotify',
  name:       'Spotify',
  clientId:   '1522350158740979843',
  urlPattern: '*://open.spotify.com/*',

  formatPresence({ mode, details: rawDetails, context, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Spotify', logo: LOGO, details: 'Browsing Spotify' });
    }

    const modeLabel = {
      track:     'Listening to music',
      playlist:  'In a playlist',
      album:     'Listening to an album',
      artist:    'Browsing an artist',
      podcast:   'Listening to a podcast',
      search:    'Searching',
      listening: 'Using Spotify',
    };

    const info    = rawDetails ? truncate(rawDetails) : null;
    const details = (info && mode !== 'search') ? info : (context || modeLabel[mode] || 'Using Spotify');
    const state   = (info && mode !== 'search') ? (modeLabel[mode] || null) : null;

    const builder = syncr.presence()
      .playing('Spotify')
      .details(details)
      .largeImage(LOGO, 'Spotify');

    if (state) builder.state(state);
    if (pageUrl?.startsWith('https://')) builder.button('Open on Spotify', pageUrl);

    return builder.build();
  },
};
