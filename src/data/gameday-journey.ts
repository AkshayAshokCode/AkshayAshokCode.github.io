// GameDay's product journey: the decisions behind the app, in order, with why.
// Taken from docs/PRODUCT_STORY.md (decisions and changelog) in the GameDay repo.
// Add a step when a decision changes how the product works, not for every feature.

export type Kind = 'Product' | 'Engineering' | 'Design';

export interface Step {
  date: string;
  kind: Kind;
  title: string;
  decision: string;
  why: string;
}

export interface Chapter {
  when: string;
  title: string;
  intro: string;
  steps: Step[];
}

export const journey = {
  title: 'How GameDay was built',
  intro:
    'GameDay started as a fix for one football group’s WhatsApp chaos. Five and a half months later it’s on the web, Google Play and the App Store. This is the path between the two: what we decided, what we changed our minds about, and why.',

  chapters: [
    {
      when: 'Jul – Sep 2026',
      title: 'One group, one problem',
      intro: 'A single weekly game, organised by hand in a group chat. The first version had to replace that chat for one real group.',
      steps: [
        {
          date: '1 Jul 2026',
          kind: 'Product',
          title: 'Start with one real group',
          decision:
            'The first version was built in under a week for one football group: groups, invite links, games with guests, day polls, random teams, UPI payments, saved turfs and streaks.',
          why: 'The organiser was counting heads, picking teams and chasing money by hand every week. A real group gives honest feedback fast.',
        },
        {
          date: '4 Jul 2026',
          kind: 'Product',
          title: 'Google sign-in, not phone numbers',
          decision: 'Phone-number sign-up was the first try. Within days it gave way to one-tap Google sign-in (and Apple on iPhone later).',
          why: 'Joining from a group-chat link should take one tap: no forms, no codes to wait for.',
        },
        {
          date: 'Sep 2026',
          kind: 'Product',
          title: 'Let the group write the backlog',
          decision:
            'Every problem the group hit became an issue: invite links that didn’t open the game, payments the collector couldn’t close, captains and keepers for fairer teams, a way to suggest a different time.',
          why: 'Real weekly use finds what matters faster than guessing. Many of the core features started as these issues.',
        },
      ],
    },
    {
      when: 'Oct 2026',
      title: 'From a website to three real apps',
      intro: 'Once the group relied on it, GameDay needed to be safe, fast and on everyone’s phone.',
      steps: [
        {
          date: '3 Oct 2026',
          kind: 'Engineering',
          title: 'Every change goes through one API',
          decision:
            'All writes moved behind server routes with validation and permission checks, and the database now rejects direct writes from apps. An OpenAPI contract is generated from the same schemas.',
          why: 'It closes off a whole class of security mistakes, and it let native apps share exactly the same rules as the website.',
        },
        {
          date: 'Oct 2026',
          kind: 'Engineering',
          title: 'Native apps on Android and iPhone',
          decision: 'A Kotlin and Jetpack Compose app and a SwiftUI app, both on the same API and database as the website.',
          why: 'The game is organised on phones. Native apps get reliable push notifications, hand off to UPI apps and come back, and open straight from a WhatsApp link.',
        },
        {
          date: '19 Oct 2026',
          kind: 'Engineering',
          title: 'Move production to Mumbai',
          decision:
            'The database and API functions moved from Sydney and the US to Mumbai. A database’s region can’t be changed in place, so production moved to a new one, with zero data loss.',
          why: 'The players are in India. Every tap was crossing an ocean. Pages also got skeleton screens and instant tap feedback, so the app is never blank.',
        },
        {
          date: '20 Oct 2026',
          kind: 'Engineering',
          title: 'Sign-in that works on office networks',
          decision: 'Web sign-in now runs through GameDay’s own domain instead of the sign-in provider’s default one.',
          why: 'Company DNS filters flagged the default sign-in domain as a “security threat”, so people couldn’t sign in at work. Nothing changed for anyone else.',
        },
        {
          date: '20 Oct 2026',
          kind: 'Product',
          title: 'Money the way turfs actually work',
          decision:
            'Pay before the game, after it, or at the turf. A whole-turf price is split Splitwise-style into whole amounts that add up exactly. After paying, the app asks one honest question: “Paid ₹150 to Arjun?”',
          why: 'Some turfs want money upfront, some prices are haggled on the day, and UPI apps don’t reliably report whether a payment went through. So GameDay doesn’t pretend it knows.',
        },
        {
          date: '22 Oct 2026',
          kind: 'Product',
          title: 'Decide who it’s for',
          decision: 'About 70% five- to seven-a-side football and 30% box cricket, built around the organiser.',
          why: 'Turf sports share the same evenings, the same 10–20-player groups and the same problem of one person paying the turf. That’s where an organiser saves the most work.',
        },
      ],
    },
    {
      when: 'Nov 2026',
      title: 'A look of its own, and feedback that’s kind',
      intro: 'With the basics working, GameDay needed to feel like a game night, and to help players without hurting friendships.',
      steps: [
        {
          date: '10–15 Nov 2026',
          kind: 'Design',
          title: 'From a ball to a floodlight',
          decision:
            'The generic ball icon became a floodlight tower lighting a pitch at night, and every app now opens with the floodlight switching on.',
          why: 'A ball says one sport and looks like every other sports app. The floodlit turf at night is what both football and box cricket players know. A first draft with court markings read as basketball, so the pitch was redrawn.',
        },
        {
          date: '14 Nov 2026',
          kind: 'Product',
          title: 'Feedback from friends, without the fallout',
          decision:
            'After a game, players rate each other with stars and tags. It’s anonymous, there’s no free text, and “Work on” tags are written as advice, in amber rather than red. Each player sees only their own.',
          why: 'Criticism from friends stings, and one rude comment could end a group. Stars still balance teams, even when a player keeps their rating hidden.',
        },
        {
          date: '21 Nov 2026',
          kind: 'Product',
          title: 'Feedback only where it fits',
          decision: 'Ratings are football-only for now. Box cricket and the other sports have no rating at all.',
          why: 'The tags were written and researched for football. Half-fitting tags for cricket would do more harm than none.',
        },
      ],
    },
    {
      when: 'Dec 2026',
      title: 'Live everywhere',
      intro: 'GameDay reached the App Store, opened up beyond India, and rethought two of its oldest features.',
      steps: [
        {
          date: '6 Dec 2026',
          kind: 'Product',
          title: 'Not just for India',
          decision:
            'Each group has its own currency and time zone. UPI appears only in rupee groups; elsewhere players pay the collector their own way. The policies cover players anywhere, and website analytics store nothing in the browser.',
          why: 'Weekly five-a-side happens everywhere. Designing only for India would have meant rebuilding later.',
        },
        {
          date: '10 Dec 2026',
          kind: 'Engineering',
          title: 'Through App Store review',
          decision: 'GameDay went live on the App Store, with a hidden email sign-in that works only for the review account.',
          why: 'Apple’s reviewer couldn’t get past Google’s “Verify it’s you” check on a new device. Everyone else still signs in with Google or Apple.',
        },
        {
          date: '12 Dec 2026',
          kind: 'Product',
          title: 'Fix no-shows, not the queue',
          decision:
            'The automatic waitlist is gone. Instead, about five hours before kickoff (never at night) every player gets “Still on for today?” with one-tap answers, and the organiser gets a summary.',
          why: 'In real groups, people who aren’t coming rarely say so, and someone moved in at the last minute has already made other plans. The real problem was silent no-shows.',
        },
        {
          date: '12 Dec 2026',
          kind: 'Product',
          title: 'Feedback should motivate, not grade',
          decision:
            'After every game, a short report leads with a strength, then one thing to try, with a practical tip for the next game. It appears only when two or more teammates agree, and never says a player got worse.',
          why: 'Feedback research says one concrete next step works better than a list of faults. Each tip was researched for casual turf football, where there’s no coach and no training.',
        },
      ],
    },
    {
      when: '13 Dec 2026',
      title: 'The reshape',
      intro:
        'Five months of features had stacked up. Home listed groups with no sign of what was happening. The game screen had nine header buttons, listed players three times, mixed organiser tools with player actions, and used words like “session” and “reserve”. Before changing anything, we researched how team, booking and RSVP apps (and WhatsApp polls, the real competition) handle this, agreed six decisions in one plan, then rebuilt on all three platforms together.',
      steps: [
        {
          date: '13 Dec 2026',
          kind: 'Design',
          title: 'One screen, one job at a time',
          decision:
            'The game screen now opens with where the game stands in plain words (“Voting open · 9 of 14 in”), a Vote · Teams · Game day · Pay bar, and one card with the one thing this person should do now. The organiser’s occasional tools moved behind Manage.',
          why: 'A player opening a game wants one answer: am I in, and what do I do? Everything else was in the way.',
        },
        {
          date: '13 Dec 2026',
          kind: 'Product',
          title: 'Vote before signing in',
          decision:
            'An invite link now shows the game itself (who’s in, when, where, the price) with I’m in right there. Tap it, sign in with one tap, and your answer is saved.',
          why: 'Every step between the WhatsApp link and “I’m in” loses people. Showing the price before voting also means nobody is surprised later.',
        },
        {
          date: '13 Dec 2026',
          kind: 'Design',
          title: 'Home is your next game',
          decision:
            'Home became the next game across all your groups with I’m in on the card, then what needs you, then your groups with what’s happening in each. Old unfinished games only show to the organiser.',
          why: 'Most visits are to answer one question about one game. Home should answer it without a tap.',
        },
        {
          date: '13 Dec 2026',
          kind: 'Product',
          title: 'Nobody is moved in without a yes',
          decision:
            'A full game offers “Tell me if a spot opens”. When one does, the organiser asks “Can you come?” and the player joins only after Yes. Backups owe nothing and are free two hours before kickoff.',
          why: 'Being told “you’re in” at the last minute, after making other plans, was worse than not being asked.',
        },
        {
          date: '13 Dec 2026',
          kind: 'Product',
          title: 'One set of words, and asking with a reason',
          decision:
            'Everything says game, Can’t make it and If a spot opens. The bare notifications prompt at sign-in became a card that says why first, and asks once more after your first I’m in.',
          why: 'Players read words like “session” and “reserve” as admin jargon. A permission prompt with no reason mostly gets a no.',
        },
      ],
    },
  ] satisfies Chapter[],

  changedMinds: [
    { from: 'Phone-number sign-up', to: 'One-tap Google and Apple sign-in', why: 'Joining from a link should take one tap.' },
    { from: 'Servers in Sydney and the US', to: 'Mumbai', why: 'Close to the players.' },
    { from: 'A ball icon', to: 'A floodlight over a pitch at night', why: 'It fits football and box cricket, and looks like nothing else.' },
    { from: 'India only', to: 'Any country, any currency', why: 'The weekly game is everywhere.' },
    { from: 'An automatic waitlist', to: 'A game-day check-in, and “Can you come?”', why: 'Silent no-shows were the real problem.' },
    { from: 'Asking for notifications at sign-in', to: 'A card that says why first', why: 'A prompt with no reason gets a no.' },
    { from: '“Session”, “reserve”, “I’m out”', to: '“Game”, “If a spot opens”, “Can’t make it”', why: 'Plain words for casual players.' },
    { from: 'Every tool on every screen', to: 'One job per screen', why: 'Features had stacked up over five months.' },
  ],

  // Under the hood: moved here from the product page, which stays non-technical.
  engineering: [
    {
      title: 'Three native clients, one backend',
      body: 'A Next.js 16 / React 19 web app, a Kotlin + Jetpack Compose Android app and a SwiftUI iOS app share the same API and Supabase Postgres database. The OpenAPI contract is generated from zod schemas, so the mobile clients stay in step.',
    },
    {
      title: 'Security by design',
      body: 'All writes go through the API with validation and permission checks, and the database rejects direct client writes. Reads use row-level security, so you only see your own groups.',
    },
    {
      title: 'Production in Mumbai',
      body: 'The API and database moved from Sydney and the US to Mumbai with zero data loss, to sit close to Indian users. Skeleton screens and instant tap feedback mean the app is never blank.',
    },
    {
      title: 'Sign-in on locked-down networks',
      body: 'Corporate DNS filters blocked Firebase’s default sign-in domain, so sign-in now runs through GameDay’s own domain via a proxy, with no change for users.',
    },
    {
      title: 'Scheduled jobs',
      body: 'Postgres cron runs kickoff reminders, day-poll follow-ups and payment nudges every 15 minutes.',
    },
    {
      title: 'Analytics without location',
      body: 'Product analytics are recorded server-side for every platform, with crash reporting in the apps. IP-based location lookup is turned off everywhere.',
    },
    {
      title: 'Tested on every change',
      body: 'Unit tests cover what would hurt most if it broke — exact payment splits, balanced teams, feedback summaries, streaks — and run with a type check and an API-contract check on every pull request.',
    },
    {
      title: 'Tested across platforms',
      body: 'A separate staging database, Playwright end-to-end tests in the browser, and Android emulators and the iOS simulator driven by UI automation against staging.',
    },
    {
      title: 'Release pipeline',
      body: 'Vercel deploys from GitHub Actions, signed Android App Bundles with Play App Signing, and versioned GitHub releases.',
    },
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Kotlin', 'Jetpack Compose', 'Swift', 'SwiftUI', 'Supabase', 'Postgres', 'Firebase', 'PostHog'],

  numbers: [
    { value: '3', label: 'platforms: web, Android, iOS' },
    { value: '170+', label: 'merged pull requests across web, Android and iOS' },
    { value: '55', label: 'API operations' },
    { value: '30', label: 'database migrations' },
    { value: '400+', label: 'unit tests, run in CI on every pull request' },
  ],

  howWeWork: [
    { title: 'Research before redesign', body: 'Big changes start with research and a written plan with the decisions agreed up front, so the product doesn’t keep changing under its users.' },
    { title: 'All three platforms together', body: 'Each change ships on the web, Android and iPhone in the same round, so no player is left on an old version of the idea.' },
    { title: 'Logic you can test', body: 'What a screen shows lives in small modules with mirrored tests on each platform, not inside the views. Payments, teams and reports are computed on the server so every app says the same thing.' },
    { title: 'Tried on real devices first', body: 'Every change is checked against a separate staging database on the web, an Android emulator and the iPhone simulator before it reaches players.' },
    { title: 'Written down as we go', body: 'A product story and changelog are updated with every change. This page is drawn from them.' },
  ],
};
