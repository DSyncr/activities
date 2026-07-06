/**
 * Syncr Activity: Twitch
 *
 * Rich presence for twitch.tv — browsing, search, live streams, VODs,
 * clips, and channel pages. Profile pictures are preferred as large images.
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

function largeImage(avatarUrl, thumbnailUrl, fallback = 'twitch_logo') {
  return normalizeImageUrl(avatarUrl) || normalizeImageUrl(thumbnailUrl) || fallback;
}

function channelLabel(channel) {
  const name = String(channel ?? '').trim();
  return name || 'Twitch';
}

function channelTabLabel(tab) {
  const labels = {
    videos:      'VODs',
    clips:       'Clips',
    about:       'About',
    schedule:    'Schedule',
    chat:        'Chat',
    collections: 'Collections',
    points:      'Channel Points',
  };
  const key = String(tab ?? '').toLowerCase();
  return labels[key] || (key ? key.charAt(0).toUpperCase() + key.slice(1) : '');
}

/** Discord requires asset hover text to be at least 2 characters. */
function imageHoverText(data, mode) {
  const candidates = [
    data.title,
    channelLabel(data.channel),
    data.gameName,
    data.searchQuery,
    data.browsingContext,
  ];

  for (const value of candidates) {
    const text = truncate(value, 128);
    if (text.length >= 2) return text;
  }

  if (mode === 'search') return 'Searching';
  if (mode === 'viewing_channel') return 'Channel';
  return 'On Twitch';
}

function channelUrl(channel) {
  const name = String(channel ?? '').trim();
  if (!name) return '';
  return `https://www.twitch.tv/${name}`;
}

module.exports = {
  id:         'twitch',
  name:       'Twitch',
  clientId:   '1522359881427062784',
  urlPattern: '*://www.twitch.tv/*',

  formatPresence(data, syncr) {
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode    = data.mode || 'browsing';

    if (mode === 'browsing' || data.browsing) {
      const ctx = data.browsingContext && data.browsingContext !== 'Twitch'
        ? data.browsingContext
        : null;
      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'Twitch',
        logo:    'twitch_logo',
        details: ctx ? `Browsing ${ctx}` : 'Browsing Twitch',
      });
    }

    if (mode === 'search' && data.searchQuery) {
      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'Twitch',
        logo:    'twitch_logo',
        details: `Searching: ${truncate(data.searchQuery)}`,
      });
    }

    if (mode === 'viewing_channel') {
      const channel = channelLabel(data.channel);
      const tab     = channelTabLabel(data.channelTab);
      const hover   = imageHoverText(data, mode);
      const builder = syncr.presence()
        .watching(channel)
        .details('Viewing channel')
        .state(tab || 'Profile')
        .largeImage(largeImage(data.avatarUrl), hover)
        .smallStatus('browsing', 'Browsing');

      if (pageUrl) builder.button('View Channel', pageUrl);
      return builder.build();
    }

    if (mode === 'watching_live') {
      const streamTitle = truncate(data.title) || channelLabel(data.channel);
      const channel     = channelLabel(data.channel);
      const game        = truncate(data.gameName);
      const paused      = !!data.paused;
      const hover       = imageHoverText(data, mode);
      const builder     = syncr.presence()
        .watching(streamTitle)
        .details(channel)
        .state(game || (paused ? 'Paused' : 'Live'))
        .largeImage(largeImage(data.avatarUrl, data.thumbnailUrl), hover)
        .smallStatus(paused ? 'paused' : 'playing', paused ? 'Paused' : 'Live');

      if (pageUrl) builder.button('Watch on Twitch', pageUrl);
      const chUrl = channelUrl(data.channel);
      if (chUrl && chUrl !== pageUrl) builder.button('View Channel', chUrl);
      return builder.build();
    }

    if (mode === 'watching_vod') {
      const vodTitle = truncate(data.title) || 'Twitch VOD';
      const channel  = channelLabel(data.channel);
      const paused   = !!data.paused;
      const hover    = imageHoverText(data, mode);
      const builder  = syncr.presence()
        .watching(vodTitle)
        .details(channel)
        .state(paused ? 'Paused' : 'Watching')
        .largeImage(largeImage(data.avatarUrl, data.thumbnailUrl), hover)
        .smallStatus(paused ? 'paused' : 'playing', paused ? 'Paused' : 'Watching')
        .progressBar(data.currentTime, data.duration, { paused });

      if (pageUrl) builder.button('Watch on Twitch', pageUrl);
      const chUrl = channelUrl(data.channel);
      if (chUrl) builder.button('View Channel', chUrl);
      return builder.build();
    }

    if (mode === 'watching_clip') {
      const clipTitle = truncate(data.title) || 'Twitch Clip';
      const channel   = channelLabel(data.channel);
      const hover     = imageHoverText(data, mode);
      const builder   = syncr.presence()
        .watching(clipTitle)
        .details(channel)
        .state('Watching clip')
        .largeImage(largeImage(data.avatarUrl, data.thumbnailUrl), hover)
        .smallStatus('playing', 'Watching');

      if (pageUrl) builder.button('Watch Clip', pageUrl);
      const chUrl = channelUrl(data.channel);
      if (chUrl) builder.button('View Channel', chUrl);
      return builder.build();
    }

    return syncr.browsing({
      type:    syncr.ActivityType.Watching,
      name:    'Twitch',
      logo:    'twitch_logo',
      details: 'Browsing Twitch',
    });
  },
};
