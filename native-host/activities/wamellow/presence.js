/**
 * Syncr Activity: Wamellow
 *
 * Shows what you're doing on wamellow.com — dashboard, documentation,
 * premium, status, and other pages.
 */

const CLIENT_ID = '1522408276489404456';
const APP_NAME  = 'Wamellow';
const SITE_URL  = 'https://wamellow.com/';

const DOC_TOPICS = {
  index:              'Documentation',
  'text-to-speech':   'Text to Speech',
  'custom-commands':  'Custom Commands',
  notifications:      'Social Notifications',
  greetings:          'Greetings',
  passport:           'Passport Verification',
  starboard:          'Starboard',
};

function clean(text, max = 128) {
  const str = String(text ?? '').trim();
  if (!str) return '';
  return str.length <= max ? str : `${str.slice(0, max - 1)}…`;
}

function formatSlug(slug) {
  const s = String(slug ?? '').trim();
  if (!s) return '';
  if (DOC_TOPICS[s]) return DOC_TOPICS[s];
  return s
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function pickState(data) {
  const title = clean(data.pageTitle);
  if (title && !/^documentation$/i.test(title) && !/sadly.*does not exist/i.test(title)) {
    return title;
  }

  if (data.dashboardTab) return formatSlug(data.dashboardTab);
  if (data.docSlug) return formatSlug(data.docSlug);

  return clean(data.state) || 'wamellow.com';
}

function pickDetails(data) {
  const details = clean(data.details);
  if (details) return details;
  return 'Browsing wamellow.com';
}

function pickButtonLabel(mode) {
  if (mode === 'invite') return 'Invite Wamellow';
  if (mode === 'dashboard' || mode === 'premium' || mode === 'login') return 'Open Dashboard';
  if (mode === 'docs' || mode === 'legal') return 'Read Docs';
  if (mode === 'status') return 'View Status';
  return 'Visit wamellow.com';
}

module.exports = {
  id:         'wamellow',
  name:       APP_NAME,
  clientId:   CLIENT_ID,
  urlPattern: '*://*.wamellow.com/*',

  formatPresence(data, syncr) {
    const mode    = data.mode || 'browsing';
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : SITE_URL;
    const details = pickDetails(data);
    const state   = pickState(data);

    const builder = syncr.presence()
      .watching(APP_NAME)
      .details(details)
      .largeImage('wamellow_logo', APP_NAME);

    if (state) builder.state(state);
    builder.button(pickButtonLabel(mode), pageUrl);

    return builder.build();
  },
};
