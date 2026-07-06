/**
 * Syncr Activity: Tay's Projects (taymaerz.de)
 *
 * Covers taymaerz.de portfolio and all self-hosted tools:
 * Humngry, WeatherWeb, Zest Search, background remover, video compressor,
 * file uploader (zip.maerz.click / woah.gayshit.wtf).
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/taymaerz/logo.png';

module.exports = {
  id:         'taymaerz',
  name:       "Tay's Projects",
  clientId:   '1522350158740979843',
  urlPattern: '*://taymaerz.de/*',

  formatPresence({ mode, context, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Playing, name: "Tay's Projects", logo: LOGO, details: "Browsing Tay's site" });
    }

    const labels = {
      portfolio:       "Browsing Tay's portfolio",
      humngry:         'Using Humngry',
      humngry_log:     'Logging a meal',
      humngry_stats:   'Viewing meal stats',
      weather:         'Checking the weather',
      zest:            'Using Zest Search',
      zest_searching:  'Searching the web',
      rm_bg:           'Removing image backgrounds',
      compress:        'Compressing a video',
      upload:          'Uploading files',
    };

    const details = labels[mode] || context || "Using Tay's tools";

    const builder = syncr.presence()
      .playing("Tay's Projects")
      .details(details)
      .largeImage(LOGO, "Tay's Projects");

    if (pageUrl?.startsWith('https://')) builder.button('Visit', pageUrl);

    return builder.build();
  },
};
