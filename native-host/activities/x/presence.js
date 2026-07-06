/**
 * Syncr Activity: X (formerly Twitter)
 *
 * Rich presence for x.com — profiles, posts, search, drafting, and browsing.
 */

function truncate(s, max = 128) {
  const str = String(s ?? '').trim();
  if (!str) return '';
  return str.length <= max ? str : `${str.slice(0, max - 1)}…`;
}

function normalizeImageUrl(url) {
  const u = String(url ?? '').trim();
  if (!u) return '';
  if (u.startsWith('https://')) return u;
  if (u.startsWith('http://')) return `https://${u.slice(7)}`;
  if (u.startsWith('//')) return `https:${u}`;
  return '';
}

function largeImage(url, fallback = 'x_logo') {
  return normalizeImageUrl(url) || fallback;
}

/** Discord requires asset hover text to be at least 2 characters. */
function imageHoverText(data, mode) {
  const profileLabel = data.displayName
    ? cleanDisplayName(data.displayName, data.handle)
    : (data.handle ? `@${data.handle}` : '');

  const candidates = [
    data.tweetText,
    profileLabel,
    data.searchQuery,
    data.details,
    data.context,
  ];

  for (const value of candidates) {
    const text = truncate(value, 128);
    if (text.length >= 2) return text;
  }

  if (mode === 'drafting') return 'Drafting';
  if (mode === 'searching') return 'Searching';
  return 'On X';
}

function profileTabLabel(tab) {
  const labels = {
    with_replies: 'Replies',
    media:        'Media',
    highlights:   'Highlights',
  };
  return labels[tab] || tab || '';
}

function searchTabLabel(tab) {
  const labels = {
    live:  'Latest',
    user:  'People',
    media: 'Media',
    list:  'Lists',
    top:   'Top',
  };
  return labels[tab] || 'Top';
}

function cleanDisplayName(raw, handle) {
  const text = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (!text) return handle ? `@${handle}` : 'someone';
  const firstLine = text.split('\n')[0].trim();
  return firstLine.replace(/@[\w]+$/, '').trim() || firstLine;
}

module.exports = {
  id:         'x',
  name:       'X',
  clientId:   '1522187963189035138',
  urlPattern: '*://x.com/*',

  formatPresence(data, syncr) {
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode    = data.mode || 'browsing';
    const avatar  = mode === 'viewing_profile'
      ? largeImage(data.avatarUrl)
      : largeImage(data.avatarUrl || data.thumbUrl);

    const hover = imageHoverText(data, mode);

    const builder = syncr.presence()
      .watching('X')
      .smallStatus('browsing', 'Browsing');

    switch (mode) {
      case 'drafting':
        builder
          .details('Drafting a post')
          .state('Composing');
        if (pageUrl) builder.button('Open on X', pageUrl);
        break;

      case 'searching': {
        const query = truncate(data.searchQuery);
        const tab   = searchTabLabel(data.searchTab);
        const state = query
          ? (tab && tab !== 'Top' ? `${query} · ${tab}` : query)
          : (tab !== 'Top' ? tab : '…');
        builder
          .details('Searching for')
          .state(state);
        if (pageUrl) builder.button('View Search', pageUrl);
        break;
      }

      case 'viewing_profile': {
        const handle = data.handle || '';
        const name   = cleanDisplayName(data.displayName, handle);
        const tab    = profileTabLabel(data.profileTab);
        builder
          .details(tab ? `Viewing ${name}'s ${tab}` : `Viewing ${name}'s profile`)
          .state(handle ? `@${handle}` : '');
        if (pageUrl) builder.button('View Profile', pageUrl);
        break;
      }

      case 'viewing_post': {
        const handle = data.handle || '';
        const text   = truncate(data.tweetText) || 'Reading a post';
        builder
          .details(handle ? `@${handle}` : 'Reading a post')
          .state(text);
        if (pageUrl) builder.button('View Post', pageUrl);
        break;
      }

      default: {
        const details = truncate(data.details) || 'Browsing X';
        const state   = truncate(data.context || data.state);
        builder.details(details);
        if (state) builder.state(state);
        if (pageUrl) builder.button('Open on X', pageUrl);
        break;
      }
    }

    return builder.largeImage(avatar, hover).build();
  },
};
