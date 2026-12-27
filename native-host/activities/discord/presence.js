/**
 * Syncr Activity: Discord
 *
 * Privacy-first — general state only on Discord client and Developer Portal.
 * No server names, channel names, usernames, or application names are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/discord/logo.png';

// Never link to the live page URL: it contains DM, server, channel, and application IDs.
const CLIENT_URL     = 'https://discord.com/app';
const DEV_PORTAL_URL = 'https://discord.com/developers/applications';

function devSectionLabel(section) {
  const key = String(section ?? '').toLowerCase();
  const labels = {
    information:           'General information',
    bot:                   'Bot settings',
    oauth2:                'OAuth2',
    'rich-presence':       'Rich Presence',
    activities:            'Activities',
    'app-testers':         'Testers',
    monetization:          'Monetization',
    analytics:             'Analytics',
    webhooks:              'Webhooks',
    installation:          'Installation',
    'discord-social-sdk':  'Social SDK',
    emojis:                'Emojis',
    customize:             'Customization',
    settings:              'Settings',
    'getting-started':     'Getting started',
    'url-mappings':        'URL mappings',
    'linked-roles':        'Linked roles',
    'app-directory':       'App directory',
    'discovery':           'Discovery',
    'in-app-purchases':    'In-app purchases',
    'age-gate':            'Age gate',
    'safety':              'Safety',
    'commands':            'Commands',
  };
  return labels[key] || (key ? key.replace(/-/g, ' ') : '');
}

module.exports = {
  id:         'discord',
  name:       'Discord',
  clientId:   '1522350158740979843',
  urlPattern: '*://discord.com/*',

  formatPresence(data, syncr) {
    const { mode, context, browsing, devSection } = data;

    if (browsing || mode === 'browsing') {
      const builder = syncr.presence()
        .playing('Discord')
        .details(context || 'Browsing Discord')
        .largeImage(LOGO, 'Discord');

      builder.button('Open Discord', CLIENT_URL);
      return builder.build();
    }

    const clientLabels = {
      dm:          'In a direct message',
      dm_home:     'Viewing direct messages',
      server:      'In a server',
      server_home: 'Browsing a server',
      store:       'Browsing the shop',
      nitro:       'Browsing Nitro',
      home:        'Browsing Discord',
    };

    const devLabels = {
      dev_embed:   'Using the embed sandbox',
      dev_apps:    'Viewing applications',
      dev_app:     'Viewing an application',
      dev_teams:   'Managing teams',
      dev_active:  'Active Developer program',
      dev_portal:  'Browsing Developer Portal',
    };

    let details = devLabels[mode] || clientLabels[mode] || context || 'Using Discord';
    let state   = '';

    if (mode === 'dev_app_section') {
      const section = devSectionLabel(devSection);
      details = 'Editing an application';
      state   = section || 'Developer Portal';
    }

    const builder = syncr.presence()
      .playing('Discord')
      .details(details)
      .largeImage(LOGO, 'Discord');

    if (state) builder.state(state);
    if (mode?.startsWith('dev_')) builder.button('Developer Portal', DEV_PORTAL_URL);
    else builder.button('Open Discord', CLIENT_URL);

    return builder.build();
  },
};
