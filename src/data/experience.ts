// Work history on the home page, newest first. Source: the FAANG resume (Dec 2026).
// Keep each role to a one-line summary and two to four highlights.
export const experience = [
  {
    when: 'Sep 2024 – now',
    role: 'Senior Mobile Engineer, Android & iOS',
    company: 'Intuit',
    via: 'via Deqode / Persistent Systems',
    summary: 'QuickBooks Mobile. I lead iOS delivery for the offshore team and work across Android too.',
    highlights: [
      'Shipped the iOS purchase flow that lets QuickBooks sell its QBLive add-on in the app for the first time',
      'Own the iOS tax engine behind invoices, estimates and sales receipts in the US, UK, Canada, Australia and more',
      'Led the GraphQL migration of a legacy API, and showed one flagged module was dead code, avoiding a 20 MB app size increase',
      'Built an AI analytics-audit skill for Claude and Cursor, now used by every iOS and Android engineer on the app',
    ],
  },
  {
    when: 'Apr 2022 – Aug 2024',
    role: 'Software Developer',
    company: 'HubEngage',
    summary: 'Employee engagement apps on Android, iOS, web and Android TV.',
    highlights: [
      'Led a 3-engineer team that built a real-time chat module across Android, iOS and web',
      'Cut crashes by 94% by separating bot crashes from real users’ in a Crashlytics pipeline',
      'Cut app size by 8% through dependency and build-configuration clean-up',
    ],
  },
  {
    when: 'Oct 2020 – Apr 2022',
    role: 'Android Developer',
    company: 'Syncnicia Software',
    summary: 'Client Android apps with streaming and payments.',
    highlights: [
      'Built in-app live streaming with real-time YouTube live chat',
      'Cut outstanding issues by 72% with a crash reporting and tracking setup',
    ],
  },
];

export const education = 'B.Tech, Computer Science and Engineering · Bharati Vidyapeeth College of Engineering, Pune · 2016–2020';
