/**
 * Syncr Activity: S.to (serienstream)
 *
 * Presence for s.to / serienstream.to / serienstream.cx (and mirror IPs).
 * Shows browsing, search, series/season preview, and episode or movie
 * playback with series title, season & episode, and episode title.
 *
 * The actual video plays inside a cross-origin hoster iframe, so live
 * playback progress is not available — presence reflects the current page.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/serienstream/logo.png';

const DEFAULT_PREFS = {
  showSeriesTitle:   true,
  showSeasonEpisode: true,
  showEpisodeTitle:  true,
  showSearchQueries: true,
  shareBrowsing:     true,
  detailedBrowsing:  true,
  showWatchButton:   true,
  showSeriesButton:  true,
};

function truncate(text, max = 128) {
  if (!text) return '';
  const s = String(text);
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

function resolvePrefs(raw) {
  const merged = { ...DEFAULT_PREFS, ...(raw || {}) };
  for (const [key, def] of Object.entries(DEFAULT_PREFS)) {
    if (typeof def !== 'boolean' || merged[key] === undefined) continue;
    if (typeof merged[key] !== 'boolean') {
      merged[key] = merged[key] !== false && merged[key] !== 'false' && merged[key] !== '0';
    }
  }
  return merged;
}

function formatPart(raw, letter) {
  const s = String(raw ?? '').trim();
  if (!s) return '';
  if (/^\d+$/.test(s)) return `${letter}${s}`;
  const m = s.match(new RegExp(`${letter}\\s*:?\\s*(\\d+)`, 'i'));
  return m ? `${letter}${m[1]}` : '';
}

function formatEpisodeState(seasonNumber, episodeNumber, episodeTitle, prefs) {
  const parts = [];
  if (prefs.showSeasonEpisode) {
    const sn = formatPart(seasonNumber, 'S');
    const en = formatPart(episodeNumber, 'E');
    if (sn) parts.push(sn);
    if (en) parts.push(en);
  }
  const label = parts.join(' · ');

  const name = prefs.showEpisodeTitle ? String(episodeTitle ?? '').trim() : '';

  if (label && name) return truncate(`${label}: ${name}`);
  if (label) return label;
  if (name) return truncate(name);
  return 'Watching';
}

function displaySeriesTitle(data, prefs) {
  if (!prefs.showSeriesTitle) return 'S.to';
  return truncate(data.seriesTitle || data.title) || 'S.to';
}

function browsingDetails(browsingContext, prefs) {
  if (!prefs.detailedBrowsing) return 'Browsing S.to';
  const ctx = browsingContext && browsingContext !== 'S.to' ? browsingContext : null;
  return ctx ? `Browsing ${ctx}` : 'Browsing S.to';
}

module.exports = {
  id:         'serienstream',
  name:       'S.to',
  clientId:   '1522350158740979843',
  urlPattern: '*://s.to/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = /^https?:\/\//.test(data.pageUrl || '') ? data.pageUrl : null;
    const seriesUrl = /^https?:\/\//.test(data.seriesUrl || '') ? data.seriesUrl : null;

    if (data.browsing) {
      if (!prefs.shareBrowsing) return null;
      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'S.to',
        logo:    LOGO,
        details: browsingDetails(data.browsingContext, prefs),
      });
    }

    if (data.mode === 'search') {
      const query = truncate(data.searchQuery);
      const details = prefs.showSearchQueries && query ? `Searching: ${query}` : 'Searching';
      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'S.to',
        logo:    LOGO,
        details,
      });
    }

    if (data.mode === 'preview') {
      const showTitle = displaySeriesTitle(data, prefs);
      const builder = syncr.presence()
        .watching(showTitle)
        .details(prefs.showSeriesTitle ? 'Browsing series' : 'Browsing S.to')
        .largeImage(LOGO, showTitle)
        .smallStatus('reading', 'Browsing');

      if (prefs.showWatchButton && pageUrl) {
        builder.button('View on S.to', pageUrl);
      }
      return builder.build();
    }

    if (data.mode === 'watching') {
      const showTitle = displaySeriesTitle(data, prefs);
      const episodeLine = formatEpisodeState(
        data.seasonNumber,
        data.episodeNumber,
        data.episodeTitle,
        prefs,
      );

      const builder = syncr.presence()
        .watching(showTitle)
        .details(episodeLine)
        .state('Watching')
        .largeImage(LOGO, showTitle)
        .smallStatus('playing', 'Watching');

      if (prefs.showWatchButton && pageUrl) {
        builder.button('Watch Episode', pageUrl);
      }
      if (prefs.showSeriesButton && seriesUrl && seriesUrl !== pageUrl) {
        builder.button('View Series', seriesUrl);
      }
      return builder.build();
    }

    if (!prefs.shareBrowsing) return null;
    return syncr.browsing({
      type:    syncr.ActivityType.Watching,
      name:    'S.to',
      logo:    LOGO,
      details: 'Browsing S.to',
    });
  },
};
