/**
 * Syncr Activity: Bluesky
 *
 * Rich presence for bsky.app — profiles, posts, search, and browsing.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/bluesky/logo.png';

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

function largeImage(url) {
  return normalizeImageUrl(url) || LOGO;
}

function formatCount(raw) {
  const n = parseInt(String(raw).replace(/,/g, ''), 10);
  if (Number.isNaN(n) || n < 0) return '';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 10_000) return `${Math.round(n / 1_000)}k`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

function cleanDisplayName(raw, handle) {
  let text = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (!text) return handle ? `@${handle}` : 'someone';

  text = text.replace(/\s+on Bluesky$/i, '').trim();
  text = text.replace(/\s+\(@[^)]+\)\s*$/, '').trim();
  text = text.replace(/\s+@[\w.-]+\s*$/, '').trim();

  const firstLine = text.split('\n')[0].trim();
  return firstLine || (handle ? `@${handle}` : 'someone');
}

function profileTabLabel(tab, data) {
  const labels = {
    posts:            'Posts',
    followers:        'Followers',
    follows:          'Following',
    'known-followers': 'Followers you know',
    search:           'Search',
    feed:             data.feedRkey ? `Feed · ${truncate(data.feedRkey, 24)}` : 'Custom feed',
    lists:            data.listRkey ? `List · ${truncate(data.listRkey, 24)}` : 'List',
    rss:              'RSS',
  };
  return labels[tab] || tab || '';
}

function engagementLabel(tab) {
  const labels = {
    'liked-by':     'Likes',
    'reposted-by':  'Reposts',
    quotes:         'Quotes',
  };
  return labels[tab] || 'Engagement';
}

function postStatsLine(data) {
  const parts = [];
  const likes = formatCount(data.likeCount);
  const reposts = formatCount(data.repostCount);
  const replies = formatCount(data.replyCount);
  if (likes) parts.push(`${likes} like${data.likeCount === '1' || data.likeCount === 1 ? '' : 's'}`);
  if (reposts) parts.push(`${reposts} repost${data.repostCount === '1' || data.repostCount === 1 ? '' : 's'}`);
  if (replies) parts.push(`${replies} repl${data.replyCount === '1' || data.replyCount === 1 ? 'y' : 'ies'}`);
  return parts.join(' · ');
}

function profileStatsLine(data) {
  const parts = [];
  const followers = formatCount(data.followersCount);
  const follows = formatCount(data.followsCount);
  const posts = formatCount(data.postsCount);
  if (followers) parts.push(`${followers} follower${data.followersCount === '1' || data.followersCount === 1 ? '' : 's'}`);
  if (follows) parts.push(`${follows} following`);
  if (posts) parts.push(`${posts} post${data.postsCount === '1' || data.postsCount === 1 ? '' : 's'}`);
  return parts.join(' · ');
}

function imageHoverText(data, mode) {
  const profileLabel = data.displayName
    ? cleanDisplayName(data.displayName, data.handle)
    : (data.handle ? `@${data.handle}` : '');

  const candidates = [
    data.postText,
    data.bio,
    profileLabel,
    data.searchQuery,
    data.details,
    data.context,
  ];

  for (const value of candidates) {
    const text = truncate(value, 128);
    if (text.length >= 2) return text;
  }

  if (mode === 'searching') return 'Searching';
  return 'On Bluesky';
}

function profileUrl(data) {
  const fromScraper = data.profileUrl?.startsWith('https://') ? data.profileUrl : null;
  if (fromScraper) return fromScraper;
  if (data.handle) return `https://bsky.app/profile/${data.handle}`;
  return null;
}

module.exports = {
  id:         'bluesky',
  name:       'Bluesky',
  clientId:   '1522350158740979843',
  urlPattern: '*://bsky.app/*',

  formatPresence(data, syncr) {
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode    = data.mode || 'browsing';
    const avatar  = mode === 'viewing_profile'
      ? largeImage(data.avatarUrl)
      : largeImage(data.avatarUrl || data.thumbUrl);

    const hover = imageHoverText(data, mode);

    const builder = syncr.presence()
      .watching('Bluesky')
      .smallStatus('browsing', 'Browsing');

    switch (mode) {
      case 'searching': {
        const query = truncate(data.searchQuery);
        builder
          .details('Searching Bluesky for')
          .state(query || '…');
        if (pageUrl) builder.button('View Search', pageUrl);
        break;
      }

      case 'viewing_profile': {
        const handle = data.handle || '';
        const name   = cleanDisplayName(data.displayName, handle);
        const tab    = profileTabLabel(data.profileTab, data);
        const stats  = profileStatsLine(data);
        const bio    = truncate(data.bio, 96);

        const details = tab && tab !== 'Posts'
          ? `Viewing ${name}'s ${tab}`
          : `Viewing ${name}'s profile`;

        const state = bio || stats || (handle ? `@${handle}` : '');

        builder
          .details(details)
          .state(state);
        if (pageUrl) builder.button('View Profile', pageUrl);
        break;
      }

      case 'viewing_post':
      case 'viewing_post_engagement': {
        const handle = data.handle || '';
        const text   = truncate(data.postText) || 'Reading a post';
        const stats  = postStatsLine(data);
        const isEngagement = mode === 'viewing_post_engagement';
        const engagement = isEngagement ? engagementLabel(data.engagementTab) : '';

        builder
          .details(handle ? `@${handle}` : 'Reading a post')
          .state(isEngagement && engagement ? `${engagement} · ${text}` : (stats ? `${text} · ${stats}` : text));

        if (pageUrl) builder.button('View Post', pageUrl);
        const authorUrl = profileUrl(data);
        if (authorUrl && authorUrl !== pageUrl) {
          builder.button('View Profile', authorUrl);
        }
        break;
      }

      default: {
        const details = truncate(data.details) || 'Browsing Bluesky';
        const state   = truncate(data.state || data.context);
        builder.details(details);
        if (state) builder.state(state);
        if (pageUrl) builder.button('Open Bluesky', pageUrl);
        break;
      }
    }

    return builder.largeImage(avatar, hover).build();
  },
};
