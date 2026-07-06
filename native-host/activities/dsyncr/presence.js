/**
 * Syncr Activity: dsyncr.com (the Syncr project website)
 *
 * A meta activity — shows on Discord when someone is browsing Syncr's own
 * site. Presence is URL-path driven (see scraper.json); nothing is scraped
 * from the page. Uses Discord activity type 3 (Watching).
 *
 * NOTE: `clientId` below is a placeholder. Create a Discord Application named
 * "Syncr" at https://discord.com/developers/applications and paste its
 * Application ID here. The large image is loaded from a public URL, so no
 * Discord art assets need to be uploaded.
 */

const CLIENT_ID = '1522350158740979843';
const APP_NAME  = 'Syncr';
const LOGO_URL  = 'https://www.dsyncr.com/assets/syncrlogo.png';
const SITE_URL  = 'https://www.dsyncr.com/';

function clean(value, max = 128) {
  const str = String(value ?? '').trim();
  if (!str) return '';
  return str.length <= max ? str : `${str.slice(0, max - 1)}…`;
}

module.exports = {
  id:         'dsyncr',
  name:       APP_NAME,
  clientId:   CLIENT_ID,
  urlPattern: '*://*.dsyncr.com/*',

  formatPresence(data, syncr) {
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : SITE_URL;
    const details = clean(data.details) || 'Browsing the Syncr site';
    const state   = clean(data.state);

    const builder = syncr.presence()
      .watching(APP_NAME)
      .details(details)
      .largeImage(LOGO_URL, APP_NAME);

    if (state) builder.state(state);
    builder.button('Visit dsyncr.com', pageUrl);

    return builder.build();
  },
};
