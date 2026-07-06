/**
 * Syncr Activity: Excalidraw
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/excalidraw/logo.png';

module.exports = {
  id:         'excalidraw',
  name:       'Excalidraw',
  clientId:   '1522350158740979843',
  urlPattern: '*://excalidraw.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Excalidraw', logo: LOGO, details: 'Drawing with Excalidraw' });
    }
    const labels = {
      drawing: 'Drawing',
    };
    return syncr.presence().playing('Excalidraw').details(labels[mode] || context || 'Drawing with Excalidraw').largeImage(LOGO, 'Excalidraw').build();
  },
};