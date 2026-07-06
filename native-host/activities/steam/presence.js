/**
 * Syncr Activity: Steam
 *
 * Rich presence for the Steam store, community, profiles, workshop,
 * market, search, and support sites.
 */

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

function largeImage(imageUrl, avatarUrl, fallback = 'steam_logo') {
  return normalizeImageUrl(imageUrl)
    || normalizeImageUrl(avatarUrl)
    || fallback;
}

function hubSectionLabel(section) {
  const key = String(section ?? '').toLowerCase();
  const labels = {
    discussions:  'Discussions',
    guides:         'Guides',
    workshop:       'Workshop',
    screenshots:    'Screenshots',
    videos:         'Videos',
    reviews:        'Reviews',
    broadcasts:     'Broadcasts',
    all:            'All discussions',
    news:           'News',
    events:         'Events',
    stats:          'Stats',
    achievements:   'Achievements',
  };
  return labels[key] || (key ? key.charAt(0).toUpperCase() + key.slice(1) : '');
}

function profileTabLabel(tab) {
  const key = String(tab ?? '').toLowerCase();
  const labels = {
    profile:     'Profile',
    home:        'Profile',
    games:       'Games',
    friends:     'Friends',
    inventory:   'Inventory',
    badges:      'Badges',
    screenshots: 'Screenshots',
    videos:      'Videos',
    workshop:    'Workshop',
    myworkshopfiles: 'Workshop files',
    art:         'Artwork',
    groups:      'Groups',
    reviews:     'Reviews',
  };
  return labels[key] || (key ? key.charAt(0).toUpperCase() + key.slice(1) : 'Profile');
}

module.exports = {
  id:         'steam',
  name:       'Steam',
  clientId:   '1522532903920078903',
  urlPattern: '*://*.steampowered.com/*',

  formatPresence(data, syncr) {
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;
    const mode    = data.mode || 'browsing';
    const art     = largeImage(data.imageUrl, data.avatarUrl);

    if (data.browsing && mode === 'browsing') {
      const ctx = data.browsingContext && data.browsingContext !== 'Steam'
        ? data.browsingContext
        : null;
      const builder = syncr.presence()
        .playing('Steam')
        .details(ctx ? `Browsing ${ctx}` : truncate(data.details) || 'Browsing Steam')
        .state(truncate(data.state) || '')
        .largeImage(art, 'Steam')
        .smallStatus('browsing', 'Steam');

      if (art.startsWith('https://')) {
        builder.metadata({ imageUrl: art, title: 'Steam' });
      }
      if (pageUrl) builder.button('Open Steam', pageUrl);
      return builder.build();
    }

    const builder = syncr.presence()
      .playing('Steam')
      .largeImage(art, truncate(data.title) || 'Steam')
      .smallStatus('playing', 'Steam');

    if (art.startsWith('https://')) {
      builder.metadata({
        imageUrl: art,
        title: truncate(data.title) || 'Steam',
      });
    }

    switch (mode) {
      case 'viewing_game':
        builder
          .details('Viewing game')
          .state(truncate(data.title) || 'Game');
        if (pageUrl) builder.button('View Game', pageUrl);
        break;

      case 'viewing_profile': {
        const name = truncate(data.profileName) || 'a profile';
        const tab  = profileTabLabel(data.profileTab);
        builder
          .details(`Viewing ${name}`)
          .state(tab !== 'Profile' ? tab : 'Profile');
        if (pageUrl) builder.button('View Profile', pageUrl);
        break;
      }

      case 'search':
        builder
          .details(truncate(data.details) || 'Searching Steam')
          .state(truncate(data.searchQuery || data.state) || '');
        if (pageUrl) builder.button('View Search', pageUrl);
        break;

      case 'viewing_workshop':
        builder
          .details('Viewing Workshop item')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Workshop', pageUrl);
        break;

      case 'viewing_market_item':
        builder
          .details('Viewing market listing')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Listing', pageUrl);
        break;

      case 'community_hub': {
        const game = truncate(data.title) || 'Community hub';
        const section = hubSectionLabel(data.hubSection);
        builder
          .details(`Viewing ${game}`)
          .state(section || game);
        if (pageUrl) builder.button('View Hub', pageUrl);
        break;
      }

      case 'viewing_group':
        builder
          .details('Viewing Steam group')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Group', pageUrl);
        break;

      case 'viewing_news':
        builder
          .details('Reading Steam news')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('Read News', pageUrl);
        break;

      case 'viewing_curator':
        builder
          .details('Viewing curator')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Curator', pageUrl);
        break;

      case 'viewing_developer':
        builder
          .details('Viewing developer')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Developer', pageUrl);
        break;

      case 'viewing_publisher':
        builder
          .details('Viewing publisher')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Publisher', pageUrl);
        break;

      case 'viewing_franchise':
        builder
          .details('Viewing franchise')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Franchise', pageUrl);
        break;

      case 'viewing_package':
        builder
          .details('Viewing package')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('View Package', pageUrl);
        break;

      case 'watching_broadcast':
        builder
          .details('Watching broadcast')
          .state(truncate(data.title) || '');
        if (pageUrl) builder.button('Watch Broadcast', pageUrl);
        break;

      default:
        builder
          .details(truncate(data.details) || 'Browsing Steam')
          .state(truncate(data.state) || '');
        if (pageUrl) builder.button('Open Steam', pageUrl);
        break;
    }

    return builder.build();
  },
};
