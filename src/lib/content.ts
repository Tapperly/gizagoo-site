// Shared marketing content used across pages.

export const venueTypes = [
  { key: 'pubs', title: 'Pubs', line: 'Turn a quiet Tuesday into the night people plan around.', emoji: 'pub' },
  { key: 'bars', title: 'Bars', line: 'Something to do between rounds that keeps groups at the table.', emoji: 'bar' },
  { key: 'hotels', title: 'Hotels', line: 'Evening entertainment for guests, without booking an act.', emoji: 'hotel' },
  { key: 'clubs', title: 'Clubs', line: 'Member nights, socials and a reason to come in midweek.', emoji: 'club' },
  { key: 'cruise', title: 'Cruise', line: 'Lounge games for sea days, across a whole ship of strangers.', emoji: 'cruise' },
  { key: 'leisure', title: 'Leisure', line: 'Holiday parks, bowling, family centres: anywhere people gather to play.', emoji: 'leisure' },
] as const

export type VenueIconKey = (typeof venueTypes)[number]['emoji']

export const steps = [
  {
    n: '1',
    title: 'Get a licence',
    line: 'Tell us about your venue. We’ll match you to a plan that fits your size and how often you want to play.',
  },
  {
    n: '2',
    title: 'Set up',
    line: 'A screen, the house Wi-Fi and guests’ phones. We help you get it running and pick the games to open with.',
  },
  {
    n: '3',
    title: 'Players play together',
    line: 'Guests join from their phones, the big screen does the drama, and the room takes care of the noise.',
  },
] as const

export const venueValues = [
  {
    title: 'Longer stays',
    line: 'A game in progress is a great reason to order another round. Groups stick around to see how it ends.',
    stat: 'Dwell time',
  },
  {
    title: 'More people through the door',
    line: 'A regular games night gives people a plan. “Quiz at yours on Thursday?” beats “shall we go out?”',
    stat: 'Footfall',
  },
  {
    title: 'Reasons to come back',
    line: 'Leaderboards, rivalries and rematches give regulars unfinished business, every week.',
    stat: 'Repeat visits',
  },
] as const

export const faqs = [
  {
    q: 'What do we need to run Gizagoo?',
    a: 'A screen the room can see, an internet connection, and guests with their phones. Exact requirements vary a little by game, and we’ll walk you through it before you start.',
  },
  {
    q: 'Do guests need to download anything?',
    a: 'Players join from their phones. Download requirements vary by game; we’ll tell you exactly what each one needs.',
  },
  {
    q: 'Do we need a host or a quizmaster?',
    a: 'You don’t need a professional one. The games keep score and handle the reveals on screen. If you have a natural show-off on staff, they’re welcome to grab the mic anyway.',
  },
  {
    q: 'How much does a licence cost?',
    a: 'It depends on your venue: how big it is, how many sites you run and how often you want to play. There are plans for every size of venue, so the quickest way to a number is to tell us about yours.',
  },
  {
    q: 'Which games are ready now?',
    a: 'Pub Trivia is ready to play. The rest of the catalogue is in prototype or development, and new games are added to your licence as they launch.',
  },
  {
    q: 'We run more than one venue. Can we license them all?',
    a: 'Yes. Groups, chains, ships and resorts can license across sites. Get in touch and we’ll put together a plan.',
  },
] as const
