/**
 * Syncr Activity: Proton Mail
 *
 * Privacy-first — only generic activity labels are shown.
 * No subjects, senders, recipients, or message content.
 */

// Never link to the live page URL: it contains message IDs and search keywords.
const OPEN_URL = 'https://mail.proton.me/';

module.exports = {
  id:         'proton-mail',
  name:       'Proton Mail',
  clientId:   '1521825889397112852',
  urlPattern: '*://mail.proton.me/*',

  formatPresence({ mode, context }, syncr) {
    const label = context || 'Browsing emails';

    const builder = syncr.presence()
      .watching('Proton Mail')
      .details(label)
      .state(mode === 'drafting' ? 'Composing' : mode === 'viewing' ? 'Reading' : 'In mailbox')
      .largeImage('proton_mail_logo', 'Proton Mail')
      .smallStatus('mail', 'Proton Mail');

    builder.button('Open Proton Mail', OPEN_URL);

    return builder.build();
  },
};
