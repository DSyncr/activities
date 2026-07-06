/**
 * Syncr Activity: Reboot Radio
 *
 * Reboot Radio (https://rebootradio.uk) runs on AzuraCast. Track data comes
 * from the station's public now-playing API. Because it's a live radio the
 * presence always uses Discord activity type 2 (Listening) while you're on the
 * site — the on-page <audio id="audio"> element and the player's play/pause
 * button are read only to tell whether audio is actually coming out of the tab
 * (for the progress bar + playing/paused icon).
 *
 * Whatever page you're on (articles, timetable, a song or presenter page, …)
 * is surfaced on the "state" line so the presence follows you around the site.
 */

const CLIENT_ID = '1470715813702144114';
const STATION   = 'Reboot Radio';
const LOGO      = 'reboot_logo';
const PAGE_URL  = 'https://rebootradio.uk/v3/';

/** Strip the " — Reboot Radio" suffix a page title may still carry. */
function cleanTitle(raw) {
  return String(raw || '').replace(/\s*[—–-]\s*Reboot Radio\s*$/i, '').trim();
}

/**
 * Map a Reboot Radio SPA route (the path after /v3/) to a friendly presence
 * line. Returns null for the home/player view so the track's album shows there
 * instead.
 */
function pageContext(path, pageTitle) {
  const route = String(path || '')
    .toLowerCase()
    .replace(/^\/v3\/?/, '')
    .replace(/^\/+/, '');
  const title = cleanTitle(pageTitle);

  if (!route || route === 'home') return null;

  const is = (p) => route.startsWith(p);

  if (is('article&id'))     return `📖 ${title || 'Reading an article'}`;
  if (is('articles'))       return '📰 Browsing articles';
  if (is('song&id'))        return title ? `🎵 ${title}` : '🎵 Viewing a song';
  if (is('profile&id'))     return title ? `👤 ${title}` : '👤 Viewing a profile';
  if (is('timetable'))      return '📅 Viewing the timetable';
  if (is('recently-played'))return '🕒 Recently played';
  if (is('request'))        return '🎶 Requesting a song';
  if (is('community'))      return '💬 In the community';
  if (is('jobs'))           return '💼 Browsing jobs';
  if (is('staff-team'))     return '👥 Meeting the staff team';
  if (is('about-us'))       return 'ℹ️ About Reboot Radio';
  if (is('ways-to-listen')) return '📻 Ways to listen';
  if (is('developers'))     return '🛠️ Browsing the API';
  return null;
}

module.exports = {
  id:         'reboot-radio',
  name:       'Reboot Radio',
  clientId:   CLIENT_ID,
  urlPattern: '*://rebootradio.uk/*',

  formatPresence(data, syncr) {
    const {
      title, artist, album, albumArt,
      currentTime, duration, playlist,
      isLive, streamer, listeners,
      audioPaused, playLabel, pageTitle, path,
    } = data;

    const norm = (s) => String(s || '').trim().toLowerCase();
    const live = isLive === true || isLive === 'true' || norm(streamer).length > 0;

    // "Is the tab actually producing sound?" — true if the play button offers
    // to Pause, or the <audio> element reports it isn't paused.
    const playing = playLabel === 'Pause' || audioPaused === 'false';

    const pageCtx    = pageContext(path, pageTitle);
    const hasTrack   = norm(title).length > 0 && norm(title) !== 'unknown track';
    const songTitle  = hasTrack ? title : STATION;
    const artistName = hasTrack ? (artist || 'Unknown Artist') : 'Live radio';

    // State line: the page you're on wins; otherwise the album / live DJ / playlist.
    let stateText;
    if (pageCtx) {
      stateText = pageCtx;
    } else if (live && streamer) {
      stateText = `🔴 LIVE — ${streamer}`;
    } else if (album && norm(album) !== norm(songTitle)) {
      stateText = album;
    } else if (playlist && norm(playlist) !== norm(STATION)) {
      stateText = `📻 ${playlist}`;
    } else {
      stateText = `📻 ${STATION}`;
    }

    const count     = Number(listeners);
    const smallText = !playing
      ? 'Tuned in'
      : Number.isFinite(count) && count > 0
        ? `${count} listening`
        : 'Live';

    const builder = syncr.presence()
      .listening(songTitle)
      .details(artistName)
      .state(stateText)
      .largeImage(albumArt || LOGO, songTitle)
      .smallStatus(playing ? 'playing' : 'paused', smallText)
      .metadata({
        album:    album && norm(album) !== norm(songTitle) ? album : undefined,
        artist:   hasTrack ? artistName : undefined,
        title:    hasTrack ? songTitle : undefined,
        url:      PAGE_URL,
        imageUrl: albumArt?.startsWith('https://') ? albumArt : undefined,
      });

    // Only show a scrubber when audio is actually playing an AutoDJ track with a
    // real length — live DJ sets have no fixed duration.
    const cur = Number(currentTime);
    const dur = Number(duration);
    if (playing && !live && hasTrack &&
        Number.isFinite(cur) && Number.isFinite(dur) && dur > 0 && cur <= dur + 5) {
      builder.progressBar(cur, dur, { paused: false });
    }

    builder.button('Listen on Reboot Radio', PAGE_URL);

    return builder.build();
  },
};
