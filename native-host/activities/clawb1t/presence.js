/**

 * Syncr Activity: ClawB1t (clawb1t.com)

 *

 * Simple site presence — shows that you are on clawb1t.com with a link button.

 * Logo is loaded from a public URL. Upload small-status assets under Rich Presence

 * → Art Assets on the Syncr Discord application (client ID above): heart, darkmiku,

 * mikuheart2.

 */



const CLIENT_ID = '1522350158740979843';

const APP_NAME  = 'ClawB1t';

const LOGO_URL  = 'https://clawb1t.com/avatar.jpg';

const SITE_URL  = 'https://clawb1t.com/';



const DEFAULT_PREFS = {

  smallStatusStyle: 'heart',

};



const SMALL_STATUS = {

  heart: {

    asset: 'heart',

    text:  'Love from ClawB1t',

  },

  darkmiku: {

    asset: 'darkmiku',

    text:  'Scary Miku',

  },

  mikuheart2: {

    asset: 'mikuheart2',

    text:  'Woooo Miku',

  },

};



function resolvePrefs(raw) {

  return { ...DEFAULT_PREFS, ...(raw || {}) };

}



function resolveSmallStatus(prefs) {

  const style = String(prefs.smallStatusStyle || 'heart').trim();

  return SMALL_STATUS[style] || SMALL_STATUS.heart;

}



module.exports = {

  id:         'clawb1t',

  name:       APP_NAME,

  clientId:   CLIENT_ID,

  urlPattern: '*://*.clawb1t.com/*',



  formatPresence(data, syncr) {

    const prefs = resolvePrefs(data._activityPrefs);

    const status = resolveSmallStatus(prefs);

    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : SITE_URL;



    return syncr.presence()

      .watching(APP_NAME)

      .details('Browsing clawb1t.com')

      .largeImage(LOGO_URL, APP_NAME)

      .smallStatus(status.asset, status.text)

      .button('Visit clawb1t.com', pageUrl)

      .build();

  },

};


