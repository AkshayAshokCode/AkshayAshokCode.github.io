// Projects under GameDay on the home page.
// Order follows the GitHub profile README (Shipped table, then Featured), then site-only repos.
const gh = (name: string) => `https://github.com/AkshayAshokCode/${name}`;

export interface Shipped {
  title: string;
  description: string;
  tech: string;
  /** The headline number, and what it counts. `downloads` fills in a live count at build time. */
  stat: { value?: string; downloads?: 'vscode' | 'jetbrains'; label: string };
  facts: string[];
  stores: { label: string; url: string }[];
  repo: string;
}

// Products on the stores, with real numbers.
export const shipped: Shipped[] = [
  {
    title: 'AndroidSensors',
    description: 'A professional toolkit for reading and visualising every sensor on an Android phone.',
    tech: 'Kotlin · Compose',
    stat: { value: '5k+', label: 'installs' },
    facts: ['150+ countries', '95% organic'],
    stores: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.akshayAshokCode.androidsensors' }],
    repo: gh('AndroidSensors'),
  },
  {
    title: 'DevFocus for VS Code',
    description: 'A focus timer and day planner for VS Code, Cursor and other VS Code-based editors.',
    tech: 'TypeScript · VS Code extension',
    stat: { downloads: 'vscode', label: 'downloads' },
    facts: ['VS Code and Cursor'],
    stores: [
      { label: 'Open VSX', url: 'https://open-vsx.org/extension/akshayashokcode/devfocus' },
    ],
    repo: gh('vscode-devfocus'),
  },
  {
    title: 'BackOnline',
    description: 'Get an alarm or a notification the moment your internet is back, so you can stop checking your phone.',
    tech: 'Kotlin · Swift',
    stat: { value: '4', label: 'platforms: Android, Android TV, iPhone, Mac' },
    facts: ['Wi-Fi or mobile data', 'No account, no ads'],
    stores: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.akshayAshokCode.backonline' },
      { label: 'App Store', url: 'https://apps.apple.com/app/id6843573468' },
    ],
    repo: gh('BackOnline'),
  },
  {
    title: 'DevFocus',
    description: 'A Pomodoro timer that lives inside Android Studio, IntelliJ IDEA and other JetBrains IDEs.',
    tech: 'Kotlin · IntelliJ plugin',
    stat: { downloads: 'jetbrains', label: 'downloads' },
    facts: ['18 JetBrains IDEs'],
    stores: [{ label: 'JetBrains Marketplace', url: 'https://plugins.jetbrains.com/plugin/30114-devfocus' }],
    repo: gh('DevFocus'),
  },
  {
    title: 'MediaKit',
    description: 'A modular Android media SDK: pick, crop, compress, record and preview, as 7 modules you install one by one.',
    tech: 'Kotlin · Compose · SDK',
    stat: { value: '1,500+', label: 'downloads on Maven Central' },
    facts: ['60 companies', '183 developers', 'in 3 months'],
    stores: [{ label: 'Maven Central', url: 'https://central.sonatype.com/namespace/io.github.akshayashokcode' }],
    repo: gh('MediaKit-android'),
  },
  {
    title: 'QA agent',
    description: 'An AI tester for web, Android and iOS: it learns a feature, writes test cases, runs them in a browser, emulator or simulator, and reports bugs with evidence.',
    tech: 'TypeScript · Playwright · Agent Skill',
    stat: { value: '3', label: 'platforms: web, Android, iOS' },
    facts: ['Claude Code plugin', 'Also Codex, Cursor, Gemini CLI, Copilot'],
    stores: [{ label: 'Install', url: `${gh('qa-agent')}#install` }],
    repo: gh('qa-agent'),
  },
];

// Reference and learning repos.
export const referenceRepos = [
  {
    title: 'YoutubeAndroid',
    description: 'A ready-made starting point for building YouTube features on Android, with 13 drop-in examples.',
    tech: 'Kotlin · Reference',
    url: gh('YoutubeAndroid'),
  },
  {
    title: 'NotePad',
    description: 'A notes app built with Compose, Room, Coroutines and Hilt, following MVVM and clean architecture.',
    tech: 'Kotlin · Compose',
    url: gh('NotePad'),
  },
  {
    title: 'Android Architectures',
    description: 'The same note-taking app built five ways: MVC, MVP, MVVM, MVI and Clean Architecture.',
    tech: 'Kotlin · Reference',
    url: gh('Android-Architectures'),
  },
  {
    title: 'Android Design Patterns',
    description: '20+ creational, structural and behavioural patterns implemented in Kotlin for Android.',
    tech: 'Kotlin · Reference',
    url: gh('Android-Design-Patterns'),
  },
];
