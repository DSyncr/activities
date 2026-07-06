/**
 * Syncr Activity: IServ
 *
 * Privacy-first â€” detected by page title containing "IServ".
 * Covers all IServ school instances regardless of domain.
 * No usernames, content, or personal data are exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/iserv/logo.png';

const SECTION_LABELS = {
  mail:       'Using Mail',
  files:      'Using Files',
  exercise:   'Doing Exercises',
  task:       'Viewing Tasks',
  messenger:  'Messaging',
  calendar:   'Using Calendar',
  dashboard:  'On the Dashboard',
  user:       'Managing Account',
  admin:      'In Administration',
  login:      'Logging in',
};

module.exports = {
  id:         'iserv',
  name:       'IServ',
  clientId:   '1522350158740979843',
  urlPattern: '*://*/iserv/*',

  formatPresence({ context, section, browsing }, syncr) {
    if (browsing || !context) {
      return syncr.browsing({
        type:    syncr.ActivityType.Playing,
        name:    'IServ',
        logo:    LOGO,
        details: 'Using IServ',
      });
    }

    const sectionLabel = section ? (SECTION_LABELS[section] || null) : null;

    return syncr.presence()
      .playing('IServ')
      .details(sectionLabel || 'Using IServ')
      .largeImage(LOGO, 'IServ')
      .build();
  },
};
