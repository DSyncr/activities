/**
 * Syncr Activity: Mapify
 *
 * Shows which module and page you are on — tasks, calendar, habits, focus,
 * finance, health, help docs, and more. Task names and personal data are
 * never exposed.
 */

const LOGO = 'https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/mapify/logo.png';

const MODULE_LABELS = {
  tasks:        'Managing tasks',
  calendar:     'Viewing calendar',
  habits:       'Tracking habits',
  matrix:       'Planning priorities',
  focus:        'In a focus session',
  finance:      'Tracking finances',
  health:       'Monitoring health',
  people:       'Managing contacts',
  countdowns:   'Viewing countdowns',
  automations:  'Building automations',
  spaces:       'In a space',
  settings:     'In settings',
};

const SMART_LIST_LABELS = {
  inbox:    'Inbox',
  today:    'Today',
  trash:    'Trash',
  upcoming: 'Upcoming',
  'wont-do': "Won't do",
  spaces:   'Spaces',
};

const CALENDAR_VIEW_LABELS = {
  day:      'Day view',
  week:     'Week view',
  month:    'Month view',
  schedule: 'Schedule view',
  year:     'Year view',
};

const SETTINGS_SECTION_LABELS = {
  account:       'Account',
  appearance:    'Appearance',
  collaborate:   'Collaborate',
  'date-time':   'Date & time',
  features:      'Features',
  focus:         'Focus settings',
  integrations:  'Integrations',
  notifications: 'Notifications',
  shortcuts:     'Shortcuts',
  'smart-list':  'Smart lists',
  statistics:    'Statistics',
  tips:          'Tips',
  changelog:     'Changelog',
  more:          'More settings',
};

const HELP_MODULE_LABELS = {
  'getting-started': 'Getting started',
  tasks:             'Tasks',
  calendar:          'Calendar',
  focus:             'Focus',
  habits:            'Habits',
  people:            'People',
  countdowns:        'Countdowns',
  finance:           'Finance',
  health:            'Health',
  automations:       'Automations',
  matrix:            'Eisenhower Matrix',
  account:           'Account',
};

const USE_CASE_LABELS = {
  students:    'Students',
  families:    'Families',
  freelancers: 'Freelancers',
  health:      'Health & wellness',
  teams:       'Teams',
};

function slugToTitle(slug) {
  return String(slug ?? '')
    .trim()
    .split(/[-_]+/)
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function helpModuleLabel(slug) {
  const key = String(slug ?? '').toLowerCase();
  return HELP_MODULE_LABELS[key] || slugToTitle(key);
}

function settingsSectionLabel(section) {
  const key = String(section ?? '').toLowerCase();
  return SETTINGS_SECTION_LABELS[key] || slugToTitle(key);
}

function smartListLabel(smartList) {
  const key = String(smartList ?? '').toLowerCase();
  return SMART_LIST_LABELS[key] || 'Smart list';
}

function calendarViewLabel(view) {
  const key = String(view ?? '').toLowerCase();
  return CALENDAR_VIEW_LABELS[key] || slugToTitle(key);
}

module.exports = {
  id:         'mapify',
  name:       'Mapify',
  clientId:   '1522350158740979843',
  urlPattern: '*://mapify.gg/*',

  formatPresence(data, syncr) {
    const {
      mode,
      module,
      section,
      smartList,
      calendarView,
      helpModule,
      helpArticle,
      useCase,
      context,
      browsing,
      pageUrl,
    } = data;

    const openUrl = pageUrl?.startsWith('https://') ? pageUrl : null;

    if (browsing || mode === 'home' || mode === 'browsing') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details(context || 'Browsing Mapify')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    const staticLabels = {
      signin:    'Signing in',
      signup:    'Creating an account',
      pricing:   'Viewing pricing',
      download:  'Downloading Mapify',
      use_cases: 'Exploring use cases',
      help:      'Help center',
    };

    if (staticLabels[mode]) {
      const builder = syncr.presence()
        .playing('Mapify')
        .details(staticLabels[mode])
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'use_case') {
      const label = USE_CASE_LABELS[String(useCase ?? '').toLowerCase()] || slugToTitle(useCase);
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Exploring use cases')
        .state(label || 'Mapify')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'help_module') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Reading the docs')
        .state(helpModuleLabel(helpModule) || 'Help center')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'help_article') {
      const article = slugToTitle(helpArticle);
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Reading the docs')
        .state(article || helpModuleLabel(helpModule) || 'Help center')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'settings') {
      const sectionLabel = settingsSectionLabel(section);
      const builder = syncr.presence()
        .playing('Mapify')
        .details('In settings')
        .state(sectionLabel || 'Settings')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'tasks_list') {
      const listLabel = smartListLabel(smartList);
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Managing tasks')
        .state(listLabel)
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'tasks_task') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Viewing a task')
        .state('Tasks')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'tasks_create') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Creating a task')
        .state('Tasks')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'tasks_shared') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Viewing shared tasks')
        .state('Tasks')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'calendar_view') {
      const viewLabel = calendarViewLabel(calendarView);
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Viewing calendar')
        .state(viewLabel || 'Calendar')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'countdown_detail') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Viewing a countdown')
        .state('Countdowns')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'person_detail') {
      const builder = syncr.presence()
        .playing('Mapify')
        .details('Viewing a contact')
        .state('People')
        .largeImage(LOGO, 'Mapify');
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    if (mode === 'module') {
      const mod = String(module ?? '').toLowerCase();
      const details = MODULE_LABELS[mod] || context || 'Using Mapify';
      const state = mod ? slugToTitle(mod) : null;
      const builder = syncr.presence()
        .playing('Mapify')
        .details(details)
        .largeImage(LOGO, 'Mapify');
      if (state && details !== state) builder.state(state);
      if (openUrl) builder.button('Open Mapify', openUrl);
      return builder.build();
    }

    const builder = syncr.presence()
      .playing('Mapify')
      .details(context || 'Using Mapify')
      .largeImage(LOGO, 'Mapify');
    if (openUrl) builder.button('Open Mapify', openUrl);
    return builder.build();
  },
};
