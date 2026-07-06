/**
 * Syncr Activity: ChatGPT
 *
 * Privacy-first by default — generic labels only.
 * Users can opt in to conversation titles and message previews via settings.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/chatgpt/logo.png';

const DEFAULT_PREFS = {
  showConversationTitle:   false,
  showLastUserMessage:     false,
  showLastAssistantMessage:false,
  detailedPresence:        false,
  shareBrowsing:           true,
  showButtons:             false,
  showArtwork:             true,
};

const MODE_LABELS = {
  in_conversation: 'In a conversation',
  gpts:            'Browsing GPTs',
  new:             'Starting a new chat',
};

function truncate(text, max = 128) {
  const s = String(text ?? '').trim();
  if (!s) return '';
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

function resolvePrefs(raw) {
  const merged = { ...DEFAULT_PREFS, ...(raw || {}) };

  for (const [key, def] of Object.entries(DEFAULT_PREFS)) {
    if (typeof def !== 'boolean' || merged[key] === undefined) continue;
    if (typeof merged[key] !== 'boolean') {
      merged[key] = merged[key] !== false && merged[key] !== 'false' && merged[key] !== '0';
    }
  }

  return merged;
}

function modeLabel(mode, context) {
  if (MODE_LABELS[mode]) return MODE_LABELS[mode];
  return truncate(context) || 'Using ChatGPT';
}

function buildConversationPresence(data, prefs) {
  const title = truncate(data.conversationTitle);
  const userMsg = truncate(data.lastUserMessage);
  const assistantMsg = truncate(data.lastAssistantMessage);

  let details = prefs.detailedPresence ? modeLabel('in_conversation', data.context) : 'Using ChatGPT';
  const stateParts = [];

  if (prefs.showConversationTitle && title) {
    details = title;
  }

  if (prefs.showLastUserMessage && userMsg) {
    stateParts.push(`You: ${userMsg}`);
  }

  if (prefs.showLastAssistantMessage && assistantMsg) {
    stateParts.push(`ChatGPT: ${assistantMsg}`);
  }

  if (!prefs.showConversationTitle && !stateParts.length) {
    details = prefs.detailedPresence ? modeLabel('in_conversation', data.context) : 'Using ChatGPT';
  }

  return {
    details,
    state: stateParts.join(' · '),
  };
}

module.exports = {
  id:         'chatgpt',
  name:       'ChatGPT',
  clientId:   '1522350158740979843',
  urlPattern: '*://chatgpt.com/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;

    if (data.browsing || !data.mode) {
      if (!prefs.shareBrowsing) return null;

      const builder = syncr.presence().playing('ChatGPT');
      builder.details(prefs.detailedPresence ? 'Browsing ChatGPT' : 'Using ChatGPT');
      if (prefs.showArtwork) builder.largeImage(LOGO, 'ChatGPT');
      if (prefs.showButtons && pageUrl) builder.button('Open ChatGPT', pageUrl);
      return builder.build();
    }

    let details;
    let state = '';

    if (data.mode === 'in_conversation') {
      ({ details, state } = buildConversationPresence(data, prefs));
    } else {
      details = prefs.detailedPresence
        ? modeLabel(data.mode, data.context)
        : 'Using ChatGPT';
    }

    const builder = syncr.presence()
      .playing('ChatGPT')
      .details(details);

    if (state) builder.state(state);
    if (prefs.showArtwork) builder.largeImage(LOGO, 'ChatGPT');
    if (prefs.showButtons && pageUrl) builder.button('Open ChatGPT', pageUrl);

    return builder.build();
  },
};
