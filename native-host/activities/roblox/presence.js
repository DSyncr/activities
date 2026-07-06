/**
 * Syncr Activity: Roblox
 *
 * Rich presence for roblox.com — experiences, profiles, groups, catalog, and browsing.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/roblox/logo.png';

function truncate(text, max = 128) {
  const s = String(text ?? '').trim();
  if (!s) return '';
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

function normalizeImageUrl(url) {
  let u = String(url ?? '').trim();
  if (!u) return '';
  if (u.startsWith('//')) u = `https:${u}`;
  if (u.startsWith('http://')) u = `https://${u.slice(7)}`;
  if (!u.startsWith('https://')) return '';
  return u;
}

function largeImage(imageUrl, avatarUrl) {
  return normalizeImageUrl(imageUrl)
    || normalizeImageUrl(avatarUrl)
    || LOGO;
}

function cleanTitle(raw) {
  let text = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (!text) return '';
  text = text.replace(/\s*[-–|]\s*Roblox\s*$/i, '').trim();
  text = text.replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
  text = text.replace(/'s Profile$/i, '').trim();
  return text;
}

function formatCount(raw) {
  const n = parseInt(String(raw).replace(/,/g, ''), 10);
  if (Number.isNaN(n) || n < 0) return '';
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 10_000) return `${Math.round(n / 1_000)}k`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

function profileTabLabel(tab) {
  const labels = {
    profile:   'Profile',
    friends:   'Friends',
    inventory: 'Inventory',
    badges:    'Badges',
    groups:    'Groups',
    favorites: 'Favorites',
    bundles:   'Bundles',
    outfits:   'Outfits',
  };
  const key = String(tab ?? '').toLowerCase();
  return labels[key] || (key ? key.charAt(0).toUpperCase() + key.slice(1) : 'Profile');
}

function groupTabLabel(tab) {
  const labels = {
    store:       'Store',
    members:     'Members',
    affiliates:  'Affiliates',
    shout:       'Shout',
    events:      'Events',
  };
  const key = String(tab ?? '').toLowerCase();
  return labels[key] || '';
}

function searchTypeLabel(type) {
  const labels = {
    users:   'Users',
    groups:  'Groups',
    catalog: 'Catalog',
  };
  return labels[String(type ?? '').toLowerCase()] || '';
}

function gameStatsLine(data) {
  const parts = [];
  const playing = formatCount(data.playingCount);
  const visits = formatCount(data.visitsCount);
  if (playing) parts.push(`${playing} playing`);
  if (visits) parts.push(`${visits} visits`);
  return parts.join(' · ');
}

module.exports = {
  id:         'roblox',
  name:       'Roblox',
  clientId:   '1522350158740979843',
  urlPattern: '*://*.roblox.com/*',

  formatPresence(data, syncr) {
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode    = data.mode || 'browsing';
    const art     = largeImage(data.imageUrl, data.avatarUrl);
    const hover   = truncate(cleanTitle(data.title) || cleanTitle(data.profileName) || data.searchQuery) || 'Roblox';

    const builder = syncr.presence()
      .playing('Roblox')
      .largeImage(art, hover)
      .smallStatus('playing', 'Roblox');

    switch (mode) {
      case 'viewing_game': {
        const title = truncate(cleanTitle(data.title)) || 'an experience';
        const stats = gameStatsLine(data);
        builder
          .details('Viewing experience')
          .state(stats ? `${title} · ${stats}` : title);
        if (pageUrl) builder.button('View Experience', pageUrl);
        break;
      }

      case 'viewing_profile': {
        const name = truncate(cleanTitle(data.profileName)) || 'a profile';
        const user = data.username ? `@${data.username}` : '';
        const tab  = profileTabLabel(data.profileTab);
        const details = tab && tab !== 'Profile'
          ? `Viewing ${name}'s ${tab}`
          : `Viewing ${name}'s profile`;
        builder
          .details(details)
          .state(user || name);
        if (pageUrl) builder.button('View Profile', pageUrl);
        break;
      }

      case 'viewing_group': {
        const title = truncate(cleanTitle(data.title)) || 'a group';
        const tab   = groupTabLabel(data.groupTab);
        const members = formatCount(data.memberCount);
        const stateParts = [title];
        if (members) stateParts.push(`${members} members`);
        builder
          .details(tab ? `Viewing group ${tab}` : 'Viewing group')
          .state(stateParts.join(' · '));
        if (pageUrl) builder.button('View Group', pageUrl);
        break;
      }

      case 'viewing_catalog_item': {
        const title = truncate(cleanTitle(data.title)) || 'Catalog item';
        builder
          .details('Viewing catalog item')
          .state(title);
        if (pageUrl) builder.button('View Item', pageUrl);
        break;
      }

      case 'viewing_badge': {
        const title = truncate(cleanTitle(data.title)) || 'Badge';
        builder
          .details('Viewing badge')
          .state(title);
        if (pageUrl) builder.button('View Badge', pageUrl);
        break;
      }

      case 'searching': {
        const query = truncate(data.searchQuery);
        const type  = searchTypeLabel(data.searchType);
        builder
          .details(type ? `Searching ${type} for` : 'Searching for')
          .state(query || '…');
        if (pageUrl) builder.button('View Search', pageUrl);
        break;
      }

      default: {
        const details = truncate(data.details) || 'Browsing Roblox';
        const state   = truncate(data.state || data.context);
        builder.details(details);
        if (state) builder.state(state);
        if (pageUrl) builder.button('Open Roblox', pageUrl);
        break;
      }
    }

    return builder.build();
  },
};
