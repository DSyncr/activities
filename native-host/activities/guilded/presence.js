/**
 * Syncr Activity: Guilded
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/guilded/logo.png';

module.exports = {
  id:         'guilded',
  name:       'Guilded',
  clientId:   '1522350158740979843',
  urlPattern: '*://guilded.gg/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Guilded', logo: LOGO, details: 'Using Guilded' });
    }
    const labels = {
      channel: 'In a channel',
      dm: 'In a direct message',
      home: 'In a server',
    };
    return syncr.presence().playing('Guilded').details(labels[mode] || context || 'Using Guilded').largeImage(LOGO, 'Guilded').build();
  },
};