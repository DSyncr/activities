/**
 * Syncr Activity: Crunchyroll
 *
 * Netflix-style presence — browsing, search, series preview, and episode
 * playback with season/episode info, AniList cover art, and a progress bar.
 *
 * Cover art is resolved in the host (not the extension) via the AniList API.
 */

const { execFileSync } = require('child_process');

const ANILIST_QUERY = `query ($search: String) {
  Media(search: $search, type: ANIME, sort: SEARCH_MATCH) {
    coverImage { extraLarge large }
  }
}`;

const DEFAULT_PREFS = {
  showSeriesTitle:   true,
  showSeasonEpisode: true,
  showEpisodeTitle:  true,
  showSearchQueries: true,
  useAnilistArt:     true,
  showProgress:      true,
  showSmallStatus:   true,
  hideWhenPaused:    false,
  showRichMetadata:  true,
  shareBrowsing:     true,
  detailedBrowsing:  true,
  showWatchButton:   true,
  showSeriesButton:  true,
};

const anilistCache = new Map();
const anilistPending = new Set();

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

  const exact = s.match(new RegExp(`^${letter}\\s*:?\\s*(\\d+)$`, 'i'));
  if (exact) return `${letter}${exact[1]}`;

  const embedded = s.match(new RegExp(`${letter}\\s*:?\\s*(\\d+)`, 'i'));
  if (embedded) return `${letter}${embedded[1]}`;

  return '';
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

  let name = '';
  if (prefs.showEpisodeTitle) {
    name = String(episodeTitle ?? '').trim();
    const en = formatPart(episodeNumber, 'E');
    if (en && name) {
      name = name.replace(new RegExp(`^${en}\\s*[-–:]\\s*`, 'i'), '').trim();
    }
  }

  if (label && name) return `${label}: ${name}`;
  if (label) return label;
  if (name) return truncate(name);
  return 'Watching';
}

function normalizeSearchTitle(title) {
  return String(title ?? '')
    .trim()
    .replace(/\s*\|\s*Crunchyroll\s*$/i, '')
    .replace(/\s*[-–]\s*(Watch|Episode|Season).*$/i, '')
    .trim();
}

function anilistCacheKey(title) {
  const normalized = normalizeSearchTitle(title);
  return normalized ? normalized.toLowerCase() : '';
}

function parseAnilistResponse(raw) {
  try {
    const json = JSON.parse(raw);
    return json?.data?.Media?.coverImage?.extraLarge
      || json?.data?.Media?.coverImage?.large
      || '';
  } catch {
    return '';
  }
}

function fetchAnilistCoverSync(search) {
  const body = JSON.stringify({
    query: ANILIST_QUERY,
    variables: { search },
  });

  try {
    const raw = execFileSync(
      'curl',
      [
        '-s',
        '-X', 'POST',
        'https://graphql.anilist.co',
        '-H', 'Content-Type: application/json',
        '-H', 'Accept: application/json',
        '--data-binary', body,
      ],
      { encoding: 'utf8', timeout: 8000, windowsHide: true },
    );
    return parseAnilistResponse(raw);
  } catch {
    return '';
  }
}

function prefetchAnilistCover(title) {
  const key = anilistCacheKey(title);
  const search = normalizeSearchTitle(title);
  if (!key || !search || anilistCache.has(key) || anilistPending.has(key)) return;

  anilistPending.add(key);
  fetch('https://graphql.anilist.co', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body:    JSON.stringify({ query: ANILIST_QUERY, variables: { search } }),
  })
    .then(r => r.json())
    .then(json => {
      const url = json?.data?.Media?.coverImage?.extraLarge
        || json?.data?.Media?.coverImage?.large
        || '';
      if (url) anilistCache.set(key, url);
    })
    .catch(() => {})
    .finally(() => anilistPending.delete(key));
}

function getAnilistCover(title) {
  const key = anilistCacheKey(title);
  const search = normalizeSearchTitle(title);
  if (!key || !search) return '';

  if (anilistCache.has(key)) return anilistCache.get(key);

  const synced = fetchAnilistCoverSync(search);
  if (synced) {
    anilistCache.set(key, synced);
    return synced;
  }

  prefetchAnilistCover(title);
  return '';
}

function pickArt(seriesTitle, prefs, fallback = 'crunchyroll_logo') {
  if (!prefs.useAnilistArt) return fallback;
  return getAnilistCover(seriesTitle) || fallback;
}

function browsingDetails(browsingContext, prefs) {
  if (!prefs.detailedBrowsing) return 'Browsing Crunchyroll';
  const ctx = browsingContext && browsingContext !== 'Crunchyroll' ? browsingContext : null;
  return ctx ? `Browsing ${ctx}` : 'Browsing Crunchyroll';
}

function displaySeriesTitle(data, prefs) {
  if (!prefs.showSeriesTitle) return 'Crunchyroll';
  return truncate(data.seriesTitle || data.title) || 'Crunchyroll';
}

module.exports = {
  id:         'crunchyroll',
  name:       'Crunchyroll',
  clientId:   '1522396699442675912',
  urlPattern: '*://www.crunchyroll.com/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const seriesUrl = data.seriesUrl?.startsWith('https://') ? data.seriesUrl : null;

    if (data.browsing) {
      if (!prefs.shareBrowsing) return null;

      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'Crunchyroll',
        logo:    'crunchyroll_logo',
        details: browsingDetails(data.browsingContext, prefs),
      });
    }

    if (data.mode === 'search' && data.searchQuery) {
      const query = truncate(data.searchQuery);
      const details = prefs.showSearchQueries && query
        ? `Searching: ${query}`
        : 'Searching';

      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'Crunchyroll',
        logo:    'crunchyroll_logo',
        details,
      });
    }

    if (data.mode === 'preview') {
      const showTitle = displaySeriesTitle(data, prefs);
      const art = pickArt(data.title || showTitle, prefs);
      const builder = syncr.presence()
        .watching(showTitle)
        .details(prefs.showSeriesTitle ? 'Browsing series' : 'Browsing Crunchyroll')
        .largeImage(art, showTitle);

      if (prefs.showSmallStatus) {
        builder.smallStatus('reading', 'Browsing');
      }

      if (prefs.showRichMetadata && art.startsWith('https://')) {
        builder.metadata({ imageUrl: art, title: showTitle });
      }

      if (prefs.showWatchButton && pageUrl) {
        builder.button('View Series', pageUrl);
      }

      return builder.build();
    }

    if (data.mode === 'watching') {
      if (prefs.hideWhenPaused && data.paused) return null;

      const showTitle = displaySeriesTitle(data, prefs);
      const art = pickArt(data.seriesTitle || data.title || showTitle, prefs);
      const episodeLine = formatEpisodeState(
        data.seasonNumber,
        data.episodeNumber,
        data.episodeTitle,
        prefs,
      );

      const builder = syncr.presence()
        .watching(showTitle)
        .details(episodeLine)
        .state(data.paused ? 'Paused' : 'Watching')
        .largeImage(art, showTitle);

      if (prefs.showSmallStatus) {
        builder.smallStatus(
          data.paused ? 'paused' : 'playing',
          data.paused ? 'Paused' : 'Watching',
        );
      }

      if (prefs.showProgress) {
        const dur = Number(data.duration);
        if (dur > 0) {
          builder.progressBar(data.currentTime, dur, { paused: data.paused });
        }
      }

      if (prefs.showRichMetadata && art.startsWith('https://')) {
        builder.metadata({ imageUrl: art, title: showTitle });
      }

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
      name:    'Crunchyroll',
      logo:    'crunchyroll_logo',
      details: 'Browsing Crunchyroll',
    });
  },
};
