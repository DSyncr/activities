/**
 * Syncr Activity: Google
 *
 * Privacy-first by default — generic labels only, no search queries.
 * Users can opt in to detailed product labels and search terms via settings.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/google/logo.png';

const DEFAULT_PREFS = {
  showSearchQueries: false,
  detailedPresence:  false,
  shareBrowsing:     true,
  showButtons:       false,
  showArtwork:       true,
};

const MODE_LABELS = {
  search: 'Searching',
  maps:   'Google Maps',
  images: 'Google Images',
  gmail:  'Gmail',
  travel: 'Google Travel',
  finance:'Google Finance',
  news:   'Google News',
};

const QUERY_MODES = new Set(['search', 'maps', 'images', 'news']);

function truncate(text, max = 128) {
  const s = String(text ?? '').trim();
  if (!s) return '';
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

function modeLabel(mode, context) {
  if (MODE_LABELS[mode]) return MODE_LABELS[mode];
  return truncate(context) || 'Using Google';
}

function decodeQueryComponent(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  try {
    return decodeURIComponent(raw.replace(/\+/g, ' '));
  } catch {
    return raw.replace(/\+/g, ' ');
  }
}

function resolveSearchQuery(data) {
  const direct = decodeQueryComponent(data.searchQuery);
  if (direct) return truncate(direct);

  const url = String(data.pageUrl || '');
  if (!url) return '';

  try {
    const u = new URL(url);
    const q = u.searchParams.get('q');
    if (q) return truncate(q);

    const m = (u.pathname || '').match(/\/maps\/(?:search|place)\/([^/]+)/);
    if (m?.[1]) return truncate(decodeQueryComponent(m[1]));
  } catch {}

  return '';
}

function canShowQuery(mode, prefs) {
  return prefs.showSearchQueries && QUERY_MODES.has(mode);
}

function buildPresenceText(data, prefs) {
  const mode = data.mode;
  const query = resolveSearchQuery(data);

  if (!prefs.detailedPresence) {
    if (canShowQuery(mode, prefs) && query) {
      return { details: query, state: '' };
    }
    return { details: 'Using Google', state: '' };
  }

  const label = modeLabel(mode, data.context);

  if (canShowQuery(mode, prefs) && query) {
    return { details: `${label}: ${query}`, state: '' };
  }

  if (mode === 'images' && data.context === 'Viewing an image') {
    return { details: 'Google Images', state: 'Viewing an image' };
  }

  return { details: label, state: '' };
}

module.exports = {
  id:         'google',
  name:       'Google',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.google.com/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;

    if (data.browsing || !data.mode) {
      if (!prefs.shareBrowsing) return null;

      const builder = syncr.presence().playing('Google');
      builder.details(prefs.detailedPresence ? (truncate(data.context) || 'Browsing Google') : 'Browsing Google');

      if (prefs.showArtwork) builder.largeImage(LOGO, 'Google');
      if (prefs.showButtons && pageUrl) builder.button('Open Google', pageUrl);

      return builder.build();
    }

    const { details, state } = buildPresenceText(data, prefs);
    const builder = syncr.presence()
      .playing('Google')
      .details(details);

    if (state) builder.state(state);
    if (prefs.showArtwork) builder.largeImage(LOGO, 'Google');
    if (prefs.showButtons && pageUrl) builder.button('Open Google', pageUrl);

    return builder.build();
  },
};
