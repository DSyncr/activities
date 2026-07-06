/**
 * Syncr Activity: Argos
 *
 * Privacy-first by default — generic labels only.
 * Users can opt in to product details, images, search terms, and categories.
 */

const DEFAULT_PREFS = {
  showProductDetails: false,
  showProductImage:   false,
  showSearchQueries:  false,
  showCategoryNames:  false,
  detailedBrowsing:   false,
  shareBrowsing:      true,
  showButtons:        false,
};

function truncate(text, max = 128) {
  const s = String(text ?? '').trim();
  if (!s) return '';
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

function titleCase(text) {
  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

function normalizeUrl(url) {
  const u = String(url ?? '').trim();
  if (!u) return '';
  if (u.startsWith('https://')) return u;
  if (u.startsWith('http://')) return `https://${u.slice(7)}`;
  if (u.startsWith('//')) return `https:${u}`;
  return '';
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

function resolveSearchQuery(data) {
  const direct = truncate(data.searchQuery);
  if (direct) return direct;

  const url = String(data.pageUrl || '');
  if (!url) return '';

  try {
    const u = new URL(url);
    return truncate(u.searchParams.get('searchTerm') || u.searchParams.get('q') || '');
  } catch {}

  return '';
}

function browsingDetails(data, prefs) {
  if (!prefs.detailedBrowsing) return 'Browsing Argos';

  const ctx = data.browsingContext && data.browsingContext !== 'Argos'
    ? data.browsingContext
    : null;

  if (ctx === 'Home') return 'Browsing home';
  if (ctx && !data.context?.includes(ctx)) return `Browsing ${ctx}`;
  return truncate(data.context) || 'Browsing Argos';
}

function applyArtwork(builder, data, prefs, hoverText) {
  const productImage = normalizeUrl(data.productImage);

  if (prefs.showProductImage && productImage) {
    builder.largeImage(productImage, hoverText || 'Argos');
    return;
  }

  builder.largeImage('argos_logo', hoverText || 'Argos');
}

function maybeButton(builder, prefs, pageUrl) {
  const openUrl = pageUrl?.startsWith('https://') ? pageUrl : 'https://www.argos.co.uk/';
  if (prefs.showButtons) builder.button('Open Argos', openUrl);
}

module.exports = {
  id:         'argos',
  name:       'Argos',
  clientId:   '1522534303915839498',
  urlPattern: '*://www.argos.co.uk/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;

    if (data.mode === 'search') {
      if (!prefs.shareBrowsing && !prefs.showSearchQueries) {
        return null;
      }

      const query = resolveSearchQuery(data);
      let details = 'Searching for items';

      if (prefs.showSearchQueries && query) {
        details = prefs.detailedBrowsing ? `Searching: ${query}` : query;
      } else if (!prefs.detailedBrowsing) {
        details = 'Browsing Argos';
      }

      const builder = syncr.presence()
        .playing('Argos')
        .details(details)
        .state('Shopping')
        .smallStatus('shopping', 'Shopping');

      applyArtwork(builder, data, prefs, query || 'Argos');
      maybeButton(builder, prefs, pageUrl);
      return builder.build();
    }

    if (data.mode === 'viewing_product') {
      const productName = truncate(data.productName);
      const productPrice = truncate(data.productPrice);

      let details = 'Viewing a product';
      let state = 'Shopping';

      if (prefs.showProductDetails) {
        if (productName) details = productName;
        if (productPrice) state = productPrice;
        else if (productName) state = 'Shopping';
      }

      const builder = syncr.presence()
        .playing('Argos')
        .details(details)
        .state(state)
        .smallStatus('shopping', 'Shopping');

      applyArtwork(builder, data, prefs, productName || 'Argos');
      maybeButton(builder, prefs, pageUrl);
      return builder.build();
    }

    if (data.mode === 'viewing_category') {
      const category = titleCase(data.categoryLabel);
      let details = 'Viewing products';

      if (prefs.showCategoryNames && category) {
        details = `Viewing ${category}`;
      } else if (!prefs.detailedBrowsing) {
        details = 'Browsing Argos';
      }

      const builder = syncr.presence()
        .playing('Argos')
        .details(details)
        .state('Shopping')
        .smallStatus('shopping', 'Shopping');

      applyArtwork(builder, data, prefs, category || 'Argos');
      maybeButton(builder, prefs, pageUrl);
      return builder.build();
    }

    if (data.browsing || data.mode === 'browsing') {
      if (!prefs.shareBrowsing) return null;

      const builder = syncr.presence()
        .playing('Argos')
        .details(browsingDetails(data, prefs))
        .state('Shopping')
        .smallStatus('shopping', 'Shopping');

      applyArtwork(builder, data, prefs, 'Argos');
      maybeButton(builder, prefs, pageUrl);
      return builder.build();
    }

    return syncr.browsing({
      type:    syncr.ActivityType.Playing,
      name:    'Argos',
      logo:    'argos_logo',
      details: prefs.detailedBrowsing ? (data.context || 'Browsing Argos') : 'Browsing Argos',
    });
  },
};
