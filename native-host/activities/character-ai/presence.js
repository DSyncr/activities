/**
 * Syncr Activity: Character.AI
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/character-ai/logo.png';

module.exports = {
  id:         'character-ai',
  name:       'Character.AI',
  clientId:   '1522350158740979843',
  urlPattern: '*://character.ai/*',

  formatPresence({ mode, context, browsing }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: 'Character.AI', logo: LOGO, details: 'Browsing Character.AI' });
    }
    const labels = {
      chatting: 'In a conversation',
      create: 'Creating a character',
    };
    return syncr.presence().playing('Character.AI').details(labels[mode] || context || 'Browsing Character.AI').largeImage(LOGO, 'Character.AI').build();
  },
};