// GameDay product page content, taken from docs/PRODUCT_STORY.md in the GameDay repo.
// Update this file when the story changes; both /gameday/ and the home page read from it.

const shot = (name: string) => `/gameday/shots/${name}.jpg`;

export const gameday = {
  url: 'https://itsgameday.vercel.app',
  playStore: 'https://play.google.com/store/apps/details?id=app.itsgameday.android',
  appStore: 'https://apps.apple.com/app/id6835068773',
  oneLiner: 'GameDay organises your weekly game, so the group chat can go back to banter.',
  summary: 'One link in the group chat handles who’s in, which day, the teams and who has paid.',
  tagline: 'Under the floodlights. The weekly game, minus the group-chat chaos.',
  audience:
    'For friend groups who play a regular game together — 5- to 7-a-side football, box cricket and more — and the one person who always ends up organising it.',
  platforms: ['Web', 'Android', 'iOS'],
  availability: 'On the App Store, Google Play and the web.',

  heroShots: [
    { src: shot('02-vote'), alt: 'Game screen: Voting open, 9 of 14 in, with I’m in and Can’t make it' },
    { src: shot('01-home'), alt: 'Home screen with the next game, I’m in on the card, and what needs you' },
    { src: shot('05-teams'), alt: 'Two balanced teams with captains marked' },
  ],

  problemIntro: 'Every weekly game runs on a WhatsApp group. WhatsApp is good for talking about the game and bad for organising it.',
  problems: [
    {
      title: '“Who’s in?” archaeology',
      body: '47 messages, three “in”s, one “maybe”, and the organiser counting heads on their fingers on Thursday night. The count is always out of date.',
    },
    {
      title: 'Picking a day',
      body: '“Sat or Sun?” turns into a 60-message negotiation, and the people who can’t make any day never say so.',
    },
    {
      title: 'Too many, too few',
      body: 'The turf fits 10 and 13 say yes. Then someone drops out on the day, and nobody finds out until kickoff.',
    },
    {
      title: 'Teams',
      body: 'Picked by whoever argues loudest. The strong players end up together, both keepers on one side, and someone feels left out.',
    },
    {
      title: 'Money',
      body: 'One person pays ₹1,800 up front, then sends “bro, payment?” one message at a time. ₹1,800 between 11 people doesn’t even split evenly.',
    },
    {
      title: 'No-shows',
      body: 'People who say “in” and don’t turn up face no consequence, and nobody keeps track.',
    },
  ],
  problemOutro:
    'The organiser carries all of it. GameDay is designed around making their week easier, while keeping each player’s part to one or two taps.',

  features: [
    {
      shot: shot('01-home'),
      alt: 'Home: the next game with I’m in and Can’t make it, Needs you, and your groups',
      title: 'Your next game, one tap away',
      points: [
        'Open the app and your next game is right there, across all your groups, with I’m in and Can’t make it on the card.',
        '“Needs you” lists what’s waiting on you: a payment, teammates to rate, a game you haven’t answered. It disappears when there’s nothing.',
        'A group with no game coming up offers whoever organised the last one “Repeat Sat 8 AM”: same turf, time and price, a week on.',
      ],
    },
    {
      shot: shot('02-vote'),
      alt: 'Game screen: Voting open, 9 of 14 spots taken, with I’m in and Can’t make it',
      title: 'One tap to commit',
      points: [
        'The organiser posts a game and everyone answers “Are you in?” with one tap. An invite link shows the game first, so friends can answer before they even sign in.',
        'One line says where the game stands — “Voting open · 9 of 14 in” — and a bar shows Vote · Teams · Game day · Pay.',
        'Bring a named guest: they count towards the headcount, get a spot on a team, and their share is added to yours.',
        'Game full? “Tell me if a spot opens.” Nobody is moved in without saying yes: when a spot opens, the organiser asks “Can you come?”',
      ],
    },
    {
      shot: shot('04-organise'),
      alt: 'Organiser view of a full box cricket game: Your job now, fill the spots, 8 of 8 in',
      title: 'The organiser’s next job, and only that',
      points: [
        'One card tells the organiser what to do now: fill the spots, close voting, pick teams, send the team sheet, wrap up, collect the money.',
        'They can remind everyone who hasn’t replied in one tap, and see who’s waiting if a spot opens.',
        'About five hours before kickoff, players get “Still on for today?” with I’m coming / Can’t make it buttons, so the organiser knows early who’s really coming.',
        'Editing, the booking, payment setup and closing voting live behind Manage, out of the players’ way.',
      ],
    },
    {
      shot: shot('05-teams'),
      alt: 'Team A and Team B with captains marked, and Share team sheet',
      title: 'Fair teams in one tap',
      points: [
        'Pick teams deals everyone into two squads with a card-shuffle reveal — random, but balanced.',
        'Volunteer captains are split one per team, goalkeepers and preferred positions are spread evenly, players’ ratings even out the strength of the two sides, and team sizes stay within one.',
        'The organiser can then move or swap players and share the team sheet to WhatsApp. If someone drops out, their team shows “1 spot open”.',
      ],
    },
    {
      shot: shot('06-pay'),
      alt: 'You owe ₹200 to Arjun Rao, with Pay ₹200 with UPI',
      title: 'No more “bro, payment?”',
      points: [
        'Pay before the game, after it, or at the turf. Enter ₹150 each, or the turf’s total: GameDay splits it Splitwise-style, in whole amounts that add up exactly.',
        'In India, one button opens GPay, PhonePe or Paytm with the amount filled in. Coming back, GameDay asks “Paid ₹150 to Arjun?”, so marking it paid is one tap.',
        'Outside India, each group has its own currency: pay the collector your usual way and mark it paid.',
        'The collector sees who’s paid at a glance, and up to three polite reminders go out for them.',
      ],
    },
    {
      shot: shot('03-mygame'),
      alt: 'My game: a 3.9 rating, the last game’s report with one thing to try and a tip, strengths and what to work on',
      title: 'Get better every game',
      points: [
        'After a football game, rate the players you played with: 1–5 stars and tags like “Accurate passing” or “Track back”. Always anonymous, no free text.',
        'My game shows a short report after every game: the strength teammates noticed most, and one thing to try next time, with a practical tip.',
        'Only you see it. Watch your rating and your “work on” list change month to month, or switch feedback off any time.',
      ],
    },
  ],

  extras: [
    { title: 'Let the group pick the day', body: 'Offer a few days and everyone ticks the ones that work. “None of these work for me” is an answer too, and one reminder goes to anyone who hasn’t replied.' },
    { title: 'Know what you owe', body: 'Your profile shows every payment you still owe, across all your groups, with a tap through to pay.' },
    { title: 'Showing up counts', body: 'Attendance is marked after kickoff; everyone is assumed to have turned up, so the organiser only unticks the no-shows. Turning up builds a streak.' },
    { title: 'Player pages', body: 'Tap any name to see that player’s position, attendance and streak, plus their UPI ID with a Copy button — or “Ask for it” if they haven’t added one.' },
    { title: 'Turfs, remembered', body: 'Save the turfs your group plays at with a map pin. “Map” opens the turf’s real Google Maps listing, or tap Call to ring them.' },
    { title: 'Suggestions, not side-chats', body: 'Players suggest a different turf or time, and the organiser applies or dismisses it in one tap.' },
    { title: 'Invites that just work', body: 'One link opens the app on Android or iPhone if it’s installed, or the store or website, and lands you in the group. Sign in with Google or Apple.' },
    { title: 'Notifications that matter', body: 'New game, teams out, “Can you come?” when a spot opens, still on for today, payment due, your feedback is in. The app says why before asking, and each type can be turned off.' },
    { title: 'Group admin', body: 'Admins edit group details, add or remove admins and remove members.' },
    { title: 'Safety and privacy', body: 'Report and block, public privacy and terms pages, and full account deletion from the app or the web.' },
  ],

  design: [
    { title: 'A turf at night', body: 'Everything is dark except what matters, with one floodlight-yellow action per screen.' },
    { title: 'A floodlit icon', body: 'A floodlight tower beside a football pitch at night, its beam lighting the goal end. The pitch fades into the dark before the edges, so no phone’s icon shape crops it. At tiny sizes it becomes just the lamp head on its pole.' },
    { title: 'The floodlight comes on', body: 'The apps and website open on the floodlight switched off; after a dark beat the lamps, beam and pitch warm up together, in about a second. Skipped with Reduce Motion.' },
    { title: 'Buttons that press in', body: 'NeoPop buttons physically depress, and numbers count up instead of jumping.' },
    { title: 'Small celebrations', body: 'Locking in your spot, the squad reveal, settling the last payment and streak milestones each get a moment.' },
    { title: 'Mobile-first', body: 'Because that’s where the group chat is. Every screen is checked at large font sizes and on narrow phones.' },
  ],

  decisions: [
    {
      title: 'Design for the organiser, one tap for players',
      body: 'Every feature was weighed by whether it saves the organiser work without adding steps for players.',
    },
    {
      title: 'Pay before or after, decided by how turfs work',
      body: 'Some turfs need money upfront; some prices get negotiated on the day. A third option, pay at the turf, covers groups where everyone pays the counter.',
    },
    {
      title: 'Splitwise-style rounding',
      body: '₹1,800 between 11 people is ₹163.64 each, which nobody can pay. GameDay charges ₹164 or ₹163 so the total is exact, and leftover rupees go to the collector first.',
    },
    {
      title: 'No fake payment confirmation',
      body: 'UPI apps don’t reliably report whether a payment went through, so GameDay doesn’t pretend. It brings you back and asks one honest question: “Paid ₹X to Y?”',
    },
    {
      title: '“None of these days” is data',
      body: 'Treating silence and “none work” differently tells the organiser who’s really out, and stops reminders going to people who already answered.',
    },
    {
      title: 'Reminders are capped',
      body: 'At most three payment reminders, one poll reminder and one organiser nudge. The app shouldn’t become the nagging friend.',
    },
    {
      title: 'Mark no-shows, not attendees',
      body: 'Attendance defaults to everyone turned up, so the organiser only unticks the few who didn’t.',
    },
    {
      title: 'Fix no-shows, not the queue',
      body: 'People who aren’t coming rarely say so, and someone moved in at the last minute has already made other plans. So there’s no automatic waitlist: a one-tap check-in on game day, and nobody joins a full game without saying yes.',
    },
    {
      title: 'Feedback from friends, without the fallout',
      body: 'Criticism from friends stings, so feedback is anonymous, private to the player, and tags only — “Work on” tags are worded as advice, in amber rather than red. Teams still need an honest number, so stars balance teams even when a player keeps their rating hidden.',
    },
    {
      title: 'One screen, one job at a time',
      body: 'The game screen once showed nine header buttons and listed players three times. Now it says where the game stands in plain words, and shows one card with the one thing this person should do now.',
    },
  ],

  legal: [
    { label: 'Privacy', href: 'https://itsgameday.vercel.app/privacy' },
    { label: 'Terms', href: 'https://itsgameday.vercel.app/terms' },
    { label: 'Support', href: 'https://itsgameday.vercel.app/support' },
  ],
};
