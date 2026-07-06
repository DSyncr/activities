/**
 * Syncr Activity: Neolobby
 *
 * Privacy-first by default — generic labels only.
 * Opt in to profile pictures, usernames, display names, post text, and search terms.
 */

const ORIGIN = 'https://neolobby.net';

const DEFAULT_PREFS = {
  showUsernames:       false,
  showDisplayNames:    false,
  showProfilePictures: false,
  showPostContent:     false,
  showSearchQueries:   false,
  detailedBrowsing:    false,
  shareBrowsing:       true,
  showButtons:         false,
};

const GENERIC = {
  viewing_profile: 'Viewing a profile',
  viewing_post:    'Viewing a post',
  chatting:        'In a chat',
  searching:       'Searching Neolobby',
  browsing_feed:   'Browsing feed',
  browsing:        'Browsing Neolobby',
};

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

function normalizeImageUrl(url) {
  const u = String(url ?? '').trim();
  if (!u || u.includes('default-pfp')) return '';
  if (u.startsWith('https://')) return u;
  if (u.startsWith('http://')) return `https://${u.slice(7)}`;
  if (u.startsWith('//')) return `https:${u}`;
  if (u.startsWith('/')) return `${ORIGIN}${u}`;
  return '';
}

function formatHandle(handle) {
  const h = String(handle ?? '').trim().replace(/^@/, '');
  return h ? `@${h}` : '';
}

function browsingLabel(data, prefs) {
  if (!prefs.detailedBrowsing) return GENERIC.browsing;

  const title = truncate(data.pageTitle);
  if (title && title !== 'Neolobby') return title;

  const ctx = data.browsingContext && data.browsingContext !== 'Neolobby'
    ? data.browsingContext
    : null;
  if (ctx) return ctx;

  return GENERIC.browsing;
}

function resolveArtwork(data, prefs, hoverText) {
  if (prefs.showProfilePictures) {
    const avatar = normalizeImageUrl(data.avatarUrl);
    if (avatar) return { url: avatar, text: hoverText || 'Neolobby' };
  }
  return { key: 'neolobby_logo', text: hoverText || 'Neolobby' };
}

function applyArtwork(builder, data, prefs, hoverText) {
  const art = resolveArtwork(data, prefs, hoverText);
  if (art.url) builder.largeImage(art.url, art.text);
  else builder.largeImage(art.key, art.text);
}

function maybeButton(builder, prefs, pageUrl) {
  if (prefs.showButtons && pageUrl) builder.button('Open Neolobby', pageUrl);
}

function personDetails(data, prefs, fallback) {
  const display = truncate(data.displayName);
  const handle = formatHandle(data.handle);

  if (prefs.showDisplayNames && display) {
    return { details: display, state: prefs.showUsernames && handle ? handle : '' };
  }

  if (prefs.showUsernames && handle) {
    return { details: handle, state: '' };
  }

  return { details: fallback, state: '' };
}

function buildProfilePresence(data, prefs) {
  return personDetails(data, prefs, GENERIC.viewing_profile);
}

function buildPostPresence(data, prefs) {
  const person = personDetails(data, prefs, GENERIC.viewing_post);
  let state = person.state;

  if (prefs.showPostContent && data.postText) {
    const post = truncate(data.postText);
    state = state ? `${state} · ${post}` : post;
  } else if (!person.state && prefs.showUsernames && !prefs.showDisplayNames) {
    state = '';
  }

  return { details: person.details, state };
}

function buildChatPresence(data, prefs) {
  return personDetails(data, prefs, GENERIC.chatting);
}

function buildSearchPresence(data, prefs) {
  const query = truncate(data.searchQuery);

  if (prefs.showSearchQueries && query) {
    if (data.handle && prefs.showUsernames) {
      return {
        details: `Searching ${formatHandle(data.handle)}`,
        state: query,
      };
    }
    return { details: query, state: '' };
  }

  if (prefs.detailedBrowsing && data.browsingContext === 'Explore') {
    return { details: 'Exploring Neolobby', state: '' };
  }

  return { details: GENERIC.searching, state: '' };
}

function buildFeedPresence(data, prefs) {
  if (!prefs.detailedBrowsing) {
    return { details: GENERIC.browsing_feed, state: '' };
  }

  const title = truncate(data.pageTitle) || 'Home';
  const tab = truncate(data.feedTab);
  return { details: title, state: tab || '' };
}

module.exports = {
  id:         'neolobby',
  name:       'Neolobby',
  clientId:   '1523005793551515798',
  urlPattern: '*://neolobby.net/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode = data.mode || (data.browsing ? 'browsing' : '');

    if (mode === 'browsing' || (data.browsing && mode !== 'browsing_feed')) {
      if (!prefs.shareBrowsing) return null;

      const builder = syncr.presence()
        .watching('Neolobby')
        .details(browsingLabel(data, prefs))
        .smallStatus('browsing', 'Browsing');

      applyArtwork(builder, data, prefs, 'Neolobby');
      maybeButton(builder, prefs, pageUrl);
      return builder.build();
    }

    let details;
    let state = '';
    let hover = 'Neolobby';

    switch (mode) {
      case 'viewing_profile':
        ({ details, state } = buildProfilePresence(data, prefs));
        hover = truncate(data.displayName) || formatHandle(data.handle) || hover;
        break;

      case 'viewing_post':
        ({ details, state } = buildPostPresence(data, prefs));
        hover = truncate(data.displayName) || formatHandle(data.handle) || hover;
        break;

      case 'chatting':
        ({ details, state } = buildChatPresence(data, prefs));
        hover = truncate(data.displayName) || formatHandle(data.handle) || hover;
        break;

      case 'searching':
        if (!prefs.shareBrowsing && !prefs.showSearchQueries) return null;
        ({ details, state } = buildSearchPresence(data, prefs));
        hover = truncate(data.searchQuery) || hover;
        break;

      case 'browsing_feed':
        if (!prefs.shareBrowsing) return null;
        ({ details, state } = buildFeedPresence(data, prefs));
        break;

      default:
        if (!prefs.shareBrowsing) return null;
        details = browsingLabel(data, prefs);
        break;
    }

    const builder = syncr.presence()
      .watching('Neolobby')
      .details(details);

    if (state) builder.state(state);
    applyArtwork(builder, data, prefs, hover);
    builder.smallStatus('browsing', 'Neolobby');
    maybeButton(builder, prefs, pageUrl);

    return builder.build();
  },
};
