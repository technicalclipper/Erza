/**
 * ERZA DEMO: everything you might want to edit lives here.
 *
 * - All times are in SECONDS from the start of the video (it renders at 60 fps).
 * - Text can contain {heart} or {pizza}; they are drawn as SVG emoji.
 * - After changing any time, run `npm run sfx` (or `npm run render`, which does it for you)
 *   so the sound effects line up again.
 */

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 60,
  durationSec: 63,
};

export const COLORS = {
  bg: '#0D0908',
  text: '#FBEEE6',
  textDim: 'rgba(251,238,230,0.62)',
  textFaint: 'rgba(251,238,230,0.40)',
  accent: '#FF6A55', // Erza coral
  accentLight: '#FF9A85',
  priority: '#FF5340', // hot coral
  silent: '#FFC9A8', // sand
  muted: '#6E625C', // warm grey
  card: 'rgba(46,36,32,0.80)',
  cardSolid: 'rgba(36,28,25,0.96)',
  cardBorder: 'rgba(255,255,255,0.11)',
};

export type AppId = 'chatly' | 'cartly' | 'munch' | 'loop' | 'teamly' | 'northstar' | 'newsly';

/** Fictional apps. Colors are for their (original, simple) icons. */
export const APPS: Record<AppId, {name: string; color: string}> = {
  chatly: {name: 'Chatly', color: '#4F8BFF'},
  cartly: {name: 'Cartly', color: '#F5A524'},
  munch: {name: 'Munch', color: '#4FB548'},
  loop: {name: 'Loop', color: '#E0459B'},
  teamly: {name: 'Teamly', color: '#14A89A'},
  northstar: {name: 'Northstar Bank', color: '#2647A8'},
  newsly: {name: 'Newsly', color: '#6B7489'},
};

export const TEXT = {
  // Scene 1
  counterLabel: 'Today:',
  counterSuffix: 'notifications',
  counterTarget: 312,
  s1Headline: ['Every app thinks', "it's important."],

  // Scene 2
  girlfriend: 'Ananya',
  ananya1: 'can we talk tonight?',
  ananya2: "you've been ignoring me all day.",
  breakup: 'I think we should break up.',
  buriers: [
    {app: 'cartly' as AppId, title: 'FLAT 70% OFF', body: 'Today only. Shop the sale now'},
    {app: 'loop' as AppId, title: '12 people liked your post', body: 'See who reacted to your photo'},
    {app: 'munch' as AppId, title: 'Hungry? {pizza}', body: 'Your favourites are 20 min away'},
  ],
  s2Headline1: ['Notifications get', 'dumped on you.'],
  s2Headline2: 'Then you get dumped.',

  // Scene 3
  s3Headline: 'Meet Erza.',
  s3Sub: 'Notifications that understand what matters.',

  // Scene 4
  s4Headline: ['Set your priorities.', 'Erza handles the rest.'],
  s4Steps: ['Priorities', 'Context', 'Rules'],
  s4Priorities: {
    title: 'Priorities',
    sub: 'People who always get through',
    people: [
      {name: 'Ananya', detail: 'Chatly', color: '#FF7A8A'},
      {name: 'Mom', detail: 'Phone', color: '#F5A524'},
      {name: 'Manager', detail: 'Teamly', color: '#14A89A'},
    ],
    tag: 'Top priority',
  },
  s4Context: {
    title: 'Context',
    sub: 'What are you up to?',
    modes: ['Working', 'Studying', 'Sleeping'],
    hint: 'Work comes first. The rest can wait.',
  },
  s4Rules: {
    title: 'Rules',
    sub: 'Your rules, on top of Erza',
    rules: [
      {title: 'Mute Cartly promos', detail: 'App rule'},
      {title: 'Keyword ‘limited offer’ → Mute', detail: 'Keyword rule'},
      {title: 'Quiet hours 11 PM – 7 AM', detail: 'Schedule'},
    ],
  },

  // Scene 5
  s5Eyebrow: 'How Erza decides',
  s5Nodes: ['Read', 'Understand context', 'Your priorities & rules', 'Score'],
  s5ScoreLabel: 'SCORE',
  decisions: {
    priority: 'Priority alert',
    muted: 'Muted',
    silent: 'Delivered silently',
  },

  // Scene 6
  s6Headline1: 'Same day.',
  s6Headline2: 'Different ending.',
  focusPill: 'Focus · Working',
  mutedPill: 'Erza muted',
  replyAction: 'Reply',
  markRead: 'Mark as read',
  replyPlaceholder: 'Message',
  reply: 'Free at 8? {heart}',
  heartReply: '{heart}',

  // Scene 7
  s7Headline: '100% on-device.',
  s7Sub: 'Your notifications never leave your phone.',

  // Scene 8
  wordmark: 'Erza',
  tagline: 'Never miss what matters.',
  footer: 'Concept demo · iQOO Builders Cup 2026',
};

/** Notifications that make up the flood (cycled in order). */
export const FLOOD_POOL: {app: AppId; title: string; body: string}[] = [
  {app: 'cartly', title: 'Price drop!', body: 'Sneakers you viewed are 40% off'},
  {app: 'loop', title: 'Rahul mentioned you', body: '"haha look at this @you"'},
  {app: 'teamly', title: '#general', body: '14 new messages'},
  {app: 'munch', title: 'Free delivery for 1 hour', body: 'Order before the timer runs out'},
  {app: 'newsly', title: '5 stories you missed', body: 'Catch up on today’s headlines'},
  {app: 'northstar', title: 'Pre-approved loan offer', body: 'Just for you. Apply in 2 minutes'},
  {app: 'loop', title: 'You have 4 new followers', body: 'See who followed you today'},
  {app: 'cartly', title: 'Mega Sale ends soon', body: 'Last 2 hours. Don’t miss out'},
  {app: 'teamly', title: 'Standup moved', body: 'Now at 10:30 in Room 4'},
  {app: 'munch', title: 'Midnight cravings?', body: 'We deliver till 3 AM'},
  {app: 'newsly', title: 'Breaking', body: 'Markets open higher today'},
  {app: 'loop', title: 'Trending now', body: 'See what everyone’s talking about'},
  {app: 'cartly', title: 'Your cart misses you', body: '3 items are waiting for you'},
  {app: 'northstar', title: 'Statement ready', body: 'Your December statement is here'},
  {app: 'teamly', title: 'Priya reacted', body: 'Liked “pushed the fix”'},
  {app: 'munch', title: 'Rate your last order', body: 'How was the paneer tikka?'},
];

/** Every timing in the film, in seconds. */
export const T = {
  // Scene 1: the flood
  buzz: 0.15,
  phoneIn: 0.5,
  firstNotif: 1.5,
  rampEnd: 8.8,
  rampStartGap: 0.8, // seconds between the first notifications
  rampEndGap: 0.085, // seconds between notifications at full waterfall
  phoneRight1: 4.4,
  s1HeadIn: 4.9,
  s1HeadOut: 7.9,
  phoneCenter2: 8.0,

  // Scene 2: the miss
  ananya1: 9.0,
  buriers: [10.0, 10.2, 10.4],
  floodResume: 10.6,
  floodResumeGap: 0.1,
  ananya2: 11.7,
  waterfall2: 12.25,
  waterfall2Gap: 0.067,
  floodEnd: 12.9,
  clear: 13.0,
  breakup: 13.7,
  phoneRight2: 15.0,
  s2Head1In: 15.3,
  s2Head2In: 16.4,

  // Scene 3: rewind + logo
  rewindStart: 18.2,
  rewindEnd: 19.5,
  logoForm: 19.9,
  s3HeadIn: 21.0,
  s3SubIn: 21.5,
  s3Out: 23.0,

  // Scene 4: setup
  s4PhoneIn: 23.2,
  s4HeadIn: 23.8,
  s4Head2In: 24.3,
  s4StepsIn: 24.8,
  beat2: 26.8,
  beat3: 29.3,
  tapStar: 25.5,
  tapWorking: 28.1,
  tapRules: [30.7, 31.2, 31.7],
  s4Out: 32.4,

  // Scene 5: pipeline
  s5PhoneMove: 32.5,
  pipelineIn: 33.2,
  s5Out: 45.7,

  // Scene 6: same day, different ending
  s6PhoneMove: 45.7,
  s6Head1In: 46.3,
  promos: [46.75, 47.3, 47.85],
  bankSilent: 48.3,
  priorityAlert: 48.85,
  tapReply: 49.6,
  typeStart: 49.95,
  typeEnd: 50.6,
  tapSend: 50.85,
  heartArrives: 51.45,
  s6Head2In: 51.55,
  s6Out: 53.2,

  // Scene 7: on-device
  pullBack: 53.2,
  miniPipeline: 53.35,
  boundary: 54.2,
  particles: 54.4,
  s7HeadIn: 54.6,
  cloudIn: 54.9,
  cloudStrike: 55.5,
  s7SubIn: 55.2,
  s7Out: 57.9,

  // Scene 8: end card
  morph: 58.0,
  logoFill: 58.65,
  wordmarkIn: 59.1,
  taglineIn: 59.6,
  footerIn: 60.1,
  fadeOut: 62.4,

  // Scene transitions: a coral light sweep (and its sound) centred on each cut.
  cuts: [23.1, 32.45, 45.7, 53.2, 57.95],
};

/** Scene 5: the three notifications that run through the pipeline. */
export type DecisionKind = 'priority' | 'muted' | 'silent';
export type PipelineCard = {
  id: string;
  app: AppId;
  title: string;
  body: string;
  notifAt: number; // heads-up appears on the phone
  lift: number; // card lifts out of the phone
  nodes: [number, number, number, number]; // arrival at each node
  context: string[]; // chips at "Understand context"
  rule?: string; // chip at "Your priorities & rules"
  countDur: number; // how long the score takes to count up
  score: number;
  decision: DecisionKind;
  decisionAt: number;
  exitAt: number;
  exit: 'return' | 'dissolve';
};

export const PIPELINE_CARDS: PipelineCard[] = [
  {
    id: 'ananya',
    app: 'chatly',
    title: 'Ananya',
    body: 'can we talk tonight?',
    notifAt: 33.6,
    lift: 34.25,
    nodes: [34.95, 36.0, 37.35, 38.7],
    context: ['Personal', 'Needs reply'],
    rule: 'Ananya = Top priority',
    countDur: 1.3,
    score: 9.6,
    decision: 'priority',
    decisionAt: 40.1,
    exitAt: 40.85,
    exit: 'return',
  },
  {
    id: 'cartly',
    app: 'cartly',
    title: 'FLAT 70% OFF',
    body: 'Today only. Shop the sale now',
    notifAt: 41.55,
    lift: 41.75,
    nodes: [42.0, 42.25, 42.5, 42.75],
    context: ['Promotion'],
    rule: 'Mute Cartly promos',
    countDur: 0.4,
    score: 1.8,
    decision: 'muted',
    decisionAt: 43.25,
    exitAt: 43.5,
    exit: 'dissolve',
  },
  {
    id: 'bank',
    app: 'northstar',
    title: '₹2,400 debited',
    body: 'From A/c XX42 via UPI',
    notifAt: 43.35,
    lift: 43.55,
    nodes: [43.75, 43.98, 44.2, 44.42],
    context: ['Finance'],
    countDur: 0.35,
    score: 6.1,
    decision: 'silent',
    decisionAt: 44.88,
    exitAt: 45.05,
    exit: 'return',
  },
];
