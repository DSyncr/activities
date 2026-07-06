/**
 * Syncr Activity: Figma
 * Privacy-first â€” no file names or design content exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/figma/logo.png';

module.exports = {
  id:         'figma',
  name:       'Figma',
  clientId:   '1522350158740979843',
  urlPattern: '*://www.figma.com/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Figma', logo: LOGO, details: 'Browsing Figma' });
    }
    const labels = { design: 'Designing', prototype: 'Viewing a prototype', figjam: 'Using FigJam', slides: 'Using Figma Slides' };
    return syncr.presence().playing('Figma').details(labels[mode] || context || 'Using Figma').largeImage(LOGO, 'Figma').build();
  },
};
