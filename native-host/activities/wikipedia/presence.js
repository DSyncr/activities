/**
 * Syncr Activity: Wikipedia
 *
 * Rich presence for Wikipedia articles — shows article title, section,
 * and lead image artwork when available.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/wikipedia/logo.png';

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

function formatLabel(text) {
  let s = String(text ?? '').trim();
  if (!s) return '';
  try {
    s = decodeURIComponent(s.replace(/\+/g, ' '));
  } catch {
    // keep raw label
  }
  return truncate(s.replace(/_/g, ' '));
}

module.exports = {
  id:         'wikipedia',
  name:       'Wikipedia',
  clientId:   '1522350158740979843',
  urlPattern: '*://*.wikipedia.org/*',

  formatPresence({
    mode, context, browsing,
    title, section, imageUrl, searchQuery, pageUrl,
  }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'Wikipedia',
        logo:    LOGO,
        details: 'Browsing Wikipedia',
      });
    }

    const art     = normalizeImageUrl(imageUrl) || LOGO;
    const article = formatLabel(title);
    const sect    = formatLabel(section);
    const query   = truncate(searchQuery);
    const link    = pageUrl?.startsWith('https://') ? pageUrl : null;

    if (mode === 'search') {
      const builder = syncr.presence()
        .watching('Wikipedia')
        .details('Searching Wikipedia')
        .state(query || 'Search')
        .largeImage(LOGO, 'Wikipedia');

      if (link) builder.button('Open Search', link);
      return builder.build();
    }

    if (mode === 'article' && article) {
      const builder = syncr.presence()
        .watching('Wikipedia')
        .details(article)
        .largeImage(art, article);

      if (sect) builder.state(sect);

      if (art.startsWith('https://')) {
        builder.metadata({ imageUrl: art, title: article });
      }

      if (link) builder.button('Open Article', link);
      return builder.build();
    }

    return syncr.presence()
      .watching('Wikipedia')
      .details(context || 'Browsing Wikipedia')
      .largeImage(LOGO, 'Wikipedia')
      .build();
  },
};
