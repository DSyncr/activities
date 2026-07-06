/**
 * Syncr Activity: LinkedIn
 * Privacy-first â€” no names, company names, or post content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/linkedin/logo.png';

module.exports = {
  id:         'linkedin',
  name:       'LinkedIn',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.linkedin.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'LinkedIn', logo: LOGO, details: 'Browsing LinkedIn' });
    }
    const labels = {
      messaging:     'In messages',
      jobs:          'Browsing jobs',
      learning:      'In LinkedIn Learning',
      profile:       'Viewing a profile',
      feed:          'Browsing feed',
      notifications: 'Viewing notifications',
    };
    return syncr.presence().watching('LinkedIn').details(labels[mode] || context || 'Using LinkedIn').largeImage(LOGO, 'LinkedIn').build();
  },
};
