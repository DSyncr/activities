/**
 * Syncr Activity: Slack
 * Distinguishes DMs from channels. No workspace or channel names exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/slack/logo.png';

module.exports = {
  id:         'slack',
  name:       'Slack',
  clientId:   '1522350158740979843',
  urlPattern: '*://app.slack.com/*',

  formatPresence({ mode, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Slack', logo: LOGO, details: 'Browsing Slack' });
    }
    const labels = {
      dm:        'In a direct message',
      channel:   'In a channel',
      workspace: 'In a workspace',
    };
    return syncr.presence().playing('Slack').details(labels[mode] || 'Using Slack').largeImage(LOGO, 'Slack').build();
  },
};
