/**
 * Syncr Activity: GitLab
 * Shows project path (group/project) as state.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/gitlab/logo.png';

module.exports = {
  id:         'gitlab',
  name:       'GitLab',
  clientId:   '1522350158740979843',
  urlPattern: '*://gitlab.com/*',

  formatPresence({ mode, details: label, state: projectPath, browsing, pageUrl }, syncr) {
    if (browsing || !mode) {
      return syncr.browsing({ type: syncr.ActivityType.Watching, name: 'GitLab', logo: LOGO, details: 'Browsing GitLab' });
    }

    const builder = syncr.presence()
      .watching('GitLab')
      .details(label || 'Using GitLab')
      .largeImage(LOGO, 'GitLab');

    if (projectPath) builder.state(projectPath.replace(/^\//, ''));
    if (pageUrl?.startsWith('https://')) builder.button('View on GitLab', pageUrl);

    return builder.build();
  },
};
