/**
 * Syncr Activity: Cloudflare
 *
 * Privacy-first — shows dashboard section and product area only.
 * Never exposes domain names, zone names, account IDs, or API tokens.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/cloudflare/logo.png';

const ZONE_SECTION_LABELS = {
  overview:              'Overview',
  dns:                   'DNS',
  'ssl-tls':             'SSL/TLS',
  security:              'Security',
  access:                'Access',
  speed:                 'Speed',
  caching:               'Caching',
  rules:                 'Rules',
  workers:               'Workers routes',
  network:               'Network',
  traffic:               'Traffic',
  analytics:             'Analytics',
  logs:                  'Logs',
  'email-routing':       'Email routing',
  firewall:              'Firewall',
  waf:                   'WAF',
  'page-rules':          'Page rules',
  zaraz:                 'Zaraz',
  'content-protection':  'Scrape Shield',
  apps:                  'Apps',
  'custom-pages':        'Custom pages',
  stream:                'Stream',
  web3:                  'Web3',
  spectrum:              'Spectrum',
};

const ZONE_SUBSECTION_LABELS = {
  records:               'DNS records',
  wizard:                'Email wizard',
  'edge-certificates':   'Edge certificates',
  'client-certificates': 'Client certificates',
  origin:                'Origin server',
  'custom-hostnames':    'Custom hostnames',
  overview:              'Overview',
  'security-rules':      'Security rules',
  'managed-rules':       'Managed rules',
  'firewall-rules':      'Firewall rules',
  tools:                 'Firewall tools',
  settings:              'Settings',
  bots:                  'Bots',
  ddos:                  'DDoS',
  optimization:          'Optimization',
  'browser-insights':    'Browser insights',
  configuration:         'Configuration',
  'cache-rules':         'Cache rules',
  'page-rules':          'Page rules',
  'redirect-rules':      'Redirect rules',
  'transform-rules':     'Transform rules',
  'configuration-rules': 'Configuration rules',
  'origin-rules':        'Origin rules',
  'compression-rules':   'Compression rules',
  traffic:               'Traffic analytics',
  security:              'Security analytics',
  performance:           'Performance analytics',
  argo:                  'Argo',
  'argo-tunnel':         'Argo Tunnel',
  'load-balancing':      'Load balancing',
  'health-checks':       'Health checks',
  'installed-apps':      'Installed apps',
  'developed-apps':      'Developed apps',
  'tools-config':        'Tools config',
  consent:               'Consent',
  history:               'History',
  monitoring:            'Monitoring',
  plans:                 'Plans',
};

const ACCOUNT_SECTION_LABELS = {
  home:                  'Account home',
  websites:              'Websites',
  domains:               'Domains',
  'workers-and-pages':   'Workers & Pages',
  workers:               'Workers',
  r2:                    'R2 storage',
  pages:                 'Pages',
  d1:                    'D1 database',
  queues:                'Queues',
  vectorize:             'Vectorize',
  hyperdrive:            'Hyperdrive',
  'workers-ai':          'Workers AI',
  billing:               'Billing',
  members:               'Members',
  'audit-log':           'Audit log',
  'audit-logs':          'Audit logs',
  notifications:         'Notifications',
  'api-tokens':          'API tokens',
  registrar:             'Registrar',
  support:               'Support',
  'security-center':     'Security center',
  turnstile:             'Turnstile',
  'waiting-room':        'Waiting room',
  challenges:            'Challenges',
  'area-1':              'Email security',
  'email-security':      'Email security',
  waf:                   'WAF',
  'magic-wan':           'Magic WAN',
  'magic-transit':       'Magic Transit',
  'magic-networks':      'Magic networks',
  tunnels:               'Tunnels',
  'network-interconnect':'Network interconnect',
  'load-balancing':      'Load balancing',
  stream:                'Stream',
  images:                'Images',
  email:                 'Email',
  analytics:             'Analytics',
  configurations:        'Configurations',
  'abuse-reports':       'Abuse reports',
  'blocked-content':     'Blocked content',
  carbon:                'Carbon impact',
  logpush:               'Logpush',
  spectrum:              'Spectrum',
  'zero-trust':          'Zero Trust',
};

const PROFILE_SECTION_LABELS = {
  'managed-profile':     'Profile settings',
  preferences:           'Preferences',
  notifications:         'Notifications',
  authentication:        'Authentication',
  'api-tokens':          'API tokens',
  sessions:              'Sessions',
};

const ZT_SECTION_LABELS = {
  overview:              'Overview',
  access:                'Access',
  gateway:               'Gateway',
  networks:              'Networks',
  tunnels:               'Tunnels',
  routes:                'Routes',
  analytics:             'Analytics',
  insights:              'Insights',
  dashboards:            'Dashboards',
  casb:                  'CASB',
  'email-security':      'Email security',
  'browser-isolation':   'Browser isolation',
  'data-loss-prevention':'Data loss prevention',
  dex:                   'DEX',
  'my-team':             'My team',
  settings:              'Settings',
};

const ZT_SUBSECTION_LABELS = {
  applications:          'Applications',
  policies:              'Policies',
  'service-auth':        'Service auth',
  'identity-providers':  'Identity providers',
  'device-posture':      'Device posture',
  'dns-policies':        'DNS policies',
  'http-policies':       'HTTP policies',
  'network-policies':    'Network policies',
  'egress-policies':     'Egress policies',
  resolvers:             'Resolvers',
  locations:             'Locations',
  connectors:            'Connectors',
};

const DOC_PRODUCT_LABELS = {
  workers:               'Workers',
  r2:                    'R2',
  pages:                 'Pages',
  stream:                'Stream',
  images:                'Images',
  d1:                    'D1',
  queues:                'Queues',
  vectorize:             'Vectorize',
  hyperdrive:            'Hyperdrive',
  'cloudflare-one':      'Cloudflare One',
  waf:                   'WAF',
  dns:                   'DNS',
  ssl:                   'SSL',
  'ssl-tls':             'SSL/TLS',
  api:                   'API',
  fundamentals:          'Fundamentals',
  'learning-paths':      'Learning paths',
  analytics:             'Analytics',
  cache:                 'Cache',
  rules:                 'Rules',
  terraform:             'Terraform',
  bots:                  'Bots',
  ddos:                  'DDoS',
  turnstile:             'Turnstile',
  email:                 'Email',
  registrar:             'Registrar',
  spectrum:              'Spectrum',
  magic:                 'Magic',
  'zero-trust':          'Zero Trust',
};

function slugToTitle(slug) {
  return String(slug ?? '')
    .trim()
    .split(/[-_/]+/)
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function splitTail(tail) {
  const parts = String(tail ?? '')
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);
  return {
    primary:   (parts[0] || '').toLowerCase(),
    secondary: parts.slice(1).join('/').toLowerCase(),
  };
}

/** Zone names in deeplinks must never surface as presence state. */
function sanitizeTail(tail) {
  const { primary } = splitTail(tail);
  if (!primary) return 'overview';
  if (primary.includes('.')) return 'overview';
  return tail;
}

function isAccountTail(tail) {
  const { primary } = splitTail(sanitizeTail(tail));
  return Boolean(ACCOUNT_SECTION_LABELS[primary]);
}

function zoneStateLabel(tail) {
  const { primary, secondary } = splitTail(sanitizeTail(tail));
  const section = ZONE_SECTION_LABELS[primary] || slugToTitle(primary);
  if (!secondary) return section;

  const subParts = secondary.split('/');
  const subKey = subParts[subParts.length - 1] || secondary;
  const sub = ZONE_SUBSECTION_LABELS[subKey]
    || ZONE_SUBSECTION_LABELS[secondary]
    || slugToTitle(subKey);
  return sub;
}

function accountStateLabel(tail) {
  const { primary, secondary } = splitTail(sanitizeTail(tail));
  const section = ACCOUNT_SECTION_LABELS[primary] || slugToTitle(primary);
  if (!secondary) return section;

  const sub = ACCOUNT_SECTION_LABELS[secondary]
    || slugToTitle(secondary.split('/')[0]);
  return `${section} · ${sub}`;
}

function profileStateLabel(tail) {
  const { primary, secondary } = splitTail(tail);
  const section = PROFILE_SECTION_LABELS[primary] || slugToTitle(primary);
  if (!secondary) return section;
  return PROFILE_SECTION_LABELS[secondary] || slugToTitle(secondary);
}

function ztStateLabel(ztSection) {
  const { primary, secondary } = splitTail(ztSection);
  const section = ZT_SECTION_LABELS[primary] || slugToTitle(primary);
  if (!secondary) return section;

  const sub = ZT_SUBSECTION_LABELS[secondary]
    || slugToTitle(secondary.split('/')[0]);
  return sub;
}

function docStateLabel(docSection) {
  const { primary, secondary } = splitTail(docSection);
  const product = DOC_PRODUCT_LABELS[primary] || slugToTitle(primary);
  if (!secondary) return product;
  return slugToTitle(secondary.split('/')[0]);
}

const PUBLIC_HOSTS = new Set(['developers.cloudflare.com', 'www.cloudflare.com', 'cloudflare.com']);

/**
 * Dashboard URLs contain account IDs and domain names, so only public pages keep
 * their path (without query or hash). Everything else links to a dashboard home.
 */
function safeButtonUrl(pageUrl) {
  let url;
  try { url = new URL(pageUrl); } catch { return null; }
  if (url.protocol !== 'https:') return null;
  if (PUBLIC_HOSTS.has(url.hostname)) return url.origin + url.pathname;
  if (url.hostname === 'one.dash.cloudflare.com') return 'https://one.dash.cloudflare.com/';
  return 'https://dash.cloudflare.com/';
}

function buildPresence(syncr, details, state, pageUrl, buttonLabel = 'Open Cloudflare') {
  const builder = syncr.presence()
    .playing('Cloudflare')
    .details(details)
    .largeImage(LOGO, 'Cloudflare');

  if (state) builder.state(state);
  if (pageUrl?.startsWith('https://')) builder.button(buttonLabel, pageUrl);
  return builder.build();
}

module.exports = {
  id:         'cloudflare',
  name:       'Cloudflare',
  clientId:   '1522570948694507692',
  urlPattern: '*://*.cloudflare.com/*',

  formatPresence(data, syncr) {
    const {
      mode,
      scope,
      sectionTail,
      docSection,
      ztSection,
      context,
      browsing,
      pageUrl,
    } = data;

    const openUrl = safeButtonUrl(pageUrl);

    if (mode === 'auth') {
      return buildPresence(syncr, 'Signing in', null, openUrl);
    }

    if (browsing || mode === 'browsing' || mode === 'marketing') {
      return buildPresence(syncr, context || 'Browsing Cloudflare', null, openUrl);
    }

    if (mode === 'profile') {
      const state = profileStateLabel(sectionTail);
      return buildPresence(syncr, 'Account profile', state, openUrl);
    }

    if (mode === 'zero_trust') {
      const state = ztStateLabel(ztSection);
      return buildPresence(syncr, context || 'Zero Trust dashboard', state, openUrl, 'Open Zero Trust');
    }

    if (mode === 'docs') {
      const state = docStateLabel(docSection);
      return buildPresence(syncr, 'Reading documentation', state, openUrl, 'Open docs');
    }

    if (mode === 'zone' || mode === 'zone_overview') {
      const state = zoneStateLabel(sectionTail);
      return buildPresence(syncr, 'Managing a domain', state, openUrl);
    }

    if (mode === 'deeplink') {
      const safeTail = sanitizeTail(sectionTail);
      if (isAccountTail(safeTail)) {
        const state = accountStateLabel(safeTail);
        return buildPresence(syncr, context || 'Cloudflare dashboard', state, openUrl);
      }
      const state = zoneStateLabel(safeTail);
      return buildPresence(syncr, 'Managing a domain', state, openUrl);
    }

    if (mode === 'account' || mode === 'account_home') {
      const state = accountStateLabel(sectionTail);
      const details = context || 'Cloudflare dashboard';
      return buildPresence(syncr, details, state, openUrl);
    }

    return buildPresence(syncr, context || 'Using Cloudflare', null, openUrl);
  },
};
