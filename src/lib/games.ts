// The Gizagoo games catalogue. Same line-up as the sister catalogue; copy is Gizagoo's own.
// Status reflects where each game is today: be honest about what's ready.

export type GameStatus = 'Ready to play' | 'Prototype' | 'In development'

export type IconKey =
  | 'trivia'
  | 'boss'
  | 'sketch'
  | 'kitchen'
  | 'bingo'
  | 'ludo'
  | 'dice'
  | 'tiles'
  | 'ships'
  | 'words'
  | 'mystery'

export type Game = {
  slug: string
  title: string
  status: GameStatus
  tagline: string
  description: string
  goodFor: string[]
  icon: IconKey
}

export type Family = {
  key: string
  name: string
  blurb: string
  colour: 'tangerine' | 'yolk' | 'mint' | 'lilac'
  games: Game[]
}

export const families: Family[] = [
  {
    key: 'quiz',
    name: 'Quiz nights',
    blurb: 'Live questions, team scores and reveals that make the whole room groan at once.',
    colour: 'tangerine',
    games: [
      {
        slug: 'pub-trivia',
        title: 'Pub Trivia',
        status: 'Ready to play',
        tagline: 'The big one. Your tables against the room.',
        description:
          'A live trivia night that runs itself. Teams answer on their phones, scores land on the big screen, and the leaderboard keeps everyone honest (and loud) until the final round.',
        goodFor: ['Weekly quiz night', 'Big rooms', 'Teams of 2–6'],
        icon: 'trivia',
      },
      {
        slug: 'boss-battle-trivia',
        title: 'Boss Battle Trivia',
        status: 'Prototype',
        tagline: 'Every right answer lands a hit.',
        description:
          'Trivia turned into a fight. The room teams up to chip away at a boss, round by round, with the questions getting meaner as it gets weaker.',
        goodFor: ['Special events', 'Mixed crowds', 'Whole-room co-op'],
        icon: 'boss',
      },
    ],
  },
  {
    key: 'party',
    name: 'Party games',
    blurb: 'Loud, silly, expressive rounds for a room that likes to egg itself on.',
    colour: 'yolk',
    games: [
      {
        slug: 'sketch-party',
        title: 'Sketch Party',
        status: 'In development',
        tagline: 'Draw badly. Guess wildly. Laugh loudly.',
        description:
          'One player draws, everyone else guesses, and the big screen shows every wobbly line. Artistic talent is strictly optional; in fact it slows you down.',
        goodFor: ['Groups & parties', 'Late-night energy', 'All ages'],
        icon: 'sketch',
      },
      {
        slug: 'kitchen-chaos',
        title: 'Kitchen Chaos',
        status: 'In development',
        tagline: 'Too many cooks is the whole point.',
        description:
          'A frantic co-op cooking scramble where the table has to shout, swap and scramble to get orders out before the timer burns.',
        goodFor: ['Tables of friends', 'Short bursts', 'Co-op'],
        icon: 'kitchen',
      },
    ],
  },
  {
    key: 'classics',
    name: 'Classics, remixed',
    blurb: 'The games everyone already knows, rebuilt so a whole room can play at once.',
    colour: 'mint',
    games: [
      {
        slug: 'bingo-royale',
        title: 'Bingo Royale',
        status: 'In development',
        tagline: 'Eyes down, elbows out.',
        description:
          'Proper bingo with a competitive twist: the whole room on one game, with power-ups and near-misses that keep every card in it until the last call.',
        goodFor: ['Afternoons & early evenings', 'Big rooms', 'All ages'],
        icon: 'bingo',
      },
      {
        slug: 'ludo-rush',
        title: 'Ludo Rush',
        status: 'In development',
        tagline: 'Ludo, minus the waiting around.',
        description:
          'The board-game staple sped right up. Quick turns, cheeky knock-backs and a race to home that fits between rounds at the bar.',
        goodFor: ['Families', 'Tables of four', 'Quick games'],
        icon: 'ludo',
      },
      {
        slug: 'yahtzee-royale',
        title: 'Yahtzee Royale',
        status: 'In development',
        tagline: 'Roll, score, gloat. Repeat.',
        description:
          'Dice, combos and a scoreboard everyone can see. Simple enough to pick up in a minute, tense enough to hold a table for twenty.',
        goodFor: ['Relaxed tables', 'Holiday crowds', 'Any group size'],
        icon: 'dice',
      },
    ],
  },
  {
    key: 'brainy',
    name: 'Brainy & sneaky',
    blurb: 'Slower-burn showdowns for players who like to think it through and then gloat about it.',
    colour: 'lilac',
    games: [
      {
        slug: 'tile-kingdom',
        title: 'Tile Kingdom',
        status: 'In development',
        tagline: 'Build it up. Box them in.',
        description:
          'A tile-laying strategy game where every piece you place grows your kingdom and quietly ruins someone else’s plans.',
        goodFor: ['Strategy fans', 'Head-to-head', 'Longer sessions'],
        icon: 'tiles',
      },
      {
        slug: 'battleships',
        title: 'Battleships',
        status: 'In development',
        tagline: 'You sank my… you know the rest.',
        description:
          'The classic hunt-and-sink duel, table against table, with the whole room watching the misses pile up.',
        goodFor: ['Rivalries', 'Head-to-head', 'Quick games'],
        icon: 'ships',
      },
      {
        slug: 'word-grid-battle',
        title: 'Word Grid Battle',
        status: 'In development',
        tagline: 'Spell fast. Steal faster.',
        description:
          'A competitive word-grid scramble. Find words, claim squares and nick the long ones out from under the next table.',
        goodFor: ['Word nerds', 'Mixed ages', 'Short rounds'],
        icon: 'words',
      },
      {
        slug: 'murder-at-the-manor',
        title: 'Murder at the Manor',
        status: 'In development',
        tagline: 'Trust nobody. Accuse everybody.',
        description:
          'A whodunnit played out as a group. Gather clues, compare notes, and point fingers at the end of the night.',
        goodFor: ['Themed nights', 'Hotels & cruise', 'Groups'],
        icon: 'mystery',
      },
    ],
  },
]

export const allGames: Game[] = families.flatMap((family) => family.games)
