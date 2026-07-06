/**
 * Syncr Activity: Mastodon (all instances)
 *
 * Detected via div#mastodon â€” covers every Mastodon instance.
 * No handles, post content, or personal data exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/mastodon/logo.png';

module.exports = {
  id:         'mastodon',
  name:       'Mastodon',
  clientId:   '1522350158740979843',
  urlPattern: '*://mastodon.social/*',

  formatPresence({ mode, context, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'Mastodon', logo: LOGO, details: 'Browsing Mastodon' });
    }

    const instance = pageUrl?.match(/^https?:\/\/([^/]+)/)?.[1] ?? null;

    const labels = {
      status:        'Viewing a post',
      profile:       'Viewing a profile',
      timeline:      'Browsing timeline',
      notifications: 'Viewing notifications',
      browsing:      'Browsing Mastodon',
    };

    const builder = syncr.presence()
      .watching('Mastodon')
      .details(labels[mode] || context || 'Using Mastodon')
      .largeImage(LOGO, 'Mastodon');

    if (instance) builder.state(instance);

    return builder.build();
  },
};
