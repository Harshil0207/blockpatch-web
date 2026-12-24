/**
 * Every visible word on the site lives here. Facts come from the Blockpatch game
 * (README, store listing and the engine config), so copy and gameplay stay in step.
 */

export const SITE = {
  name: 'Blockpatch',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://blockpatch.multicodegenius.com',
  officialUrl: 'https://blockpatch.multicodegenius.com',
  title: 'Blockpatch: Block Puzzle Game for Android and iOS',
  description:
    'Fit colorful blocks, clear full rows and columns, and chain combos. Play Classic, Daily, Timed, and Custom block puzzle modes on Android and iOS.',
  locale: 'en_US',
  ogImageAlt: 'Blockpatch board with a row clearing in a 3D block puzzle',
} as const;

export const NAV_LINKS = [
  { href: '/#modes', label: 'Modes' },
  { href: '/#combos', label: 'Combos' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#play-your-way', label: 'Settings' },
  { href: '/#faq', label: 'FAQ' },
] as const;

export const HERO = {
  eyebrow: 'Block puzzle for Android and iOS',
  headline: ['Clear the grid.', 'Chain the combo.'],
  subheadline:
    'Blockpatch is a drag and drop block puzzle. Place colorful pieces, clear full rows and columns, and build a combo that multiplies every line you clear.',
  proof: 'Four ways to play, a fixed daily puzzle, and a skippable one move tutorial.',
  primaryCta: { label: 'Explore the four modes', href: '#modes' },
  secondaryCta: { label: 'See how combos score', href: '#combos' },
} as const;

export const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.multicodegenius.blockpatch';

export const TAGLINE =
  'Every piece has one right place on the board. Find it before the grid fills, then chain the clears that follow.';

export type BlockColorName = 'blue' | 'purple' | 'orange' | 'green' | 'yellow' | 'red' | 'cyan' | 'pink';

/** The game's piece colors. Used as accents only, never as page backgrounds. */
export const BLOCK_COLOR_HEX: Record<BlockColorName, string> = {
  blue: '#3d8bff',
  purple: '#9b5cff',
  orange: '#ff8a2b',
  green: '#33d17a',
  yellow: '#ffd23f',
  red: '#ff4d5e',
  cyan: '#2ec8e6',
  pink: '#ff5cb4',
};

export const MODES: ReadonlyArray<{
  key: string;
  name: string;
  tag: string;
  body: string;
  detail: string;
  color: BlockColorName;
}> = [
  {
    key: 'classic',
    name: 'Classic',
    tag: 'Your own pace',
    body:
      'Play an 8 by 8 grid at your own pace and chase your best score. Pausing saves the run, so Continue on the home screen picks up exactly where you stopped.',
    detail: '8 by 8 board, saved between sessions',
    color: 'blue',
  },
  {
    key: 'daily',
    name: 'Daily',
    tag: 'One puzzle per day',
    body:
      'Everyone on the same local calendar date gets the same piece sequence. You get one attempt per day, so every score is a fair comparison.',
    detail: 'Fixed piece sequence per local date',
    color: 'orange',
  },
  {
    key: 'timed',
    name: 'Timed',
    tag: 'Two minutes on the clock',
    body:
      'Score as many points as you can before the clock runs out. Every placement counts, and the run ends where it stands when time is up.',
    detail: 'Two minute clock for every run',
    color: 'yellow',
  },
  {
    key: 'custom',
    name: 'Custom',
    tag: 'Your board, your difficulty',
    body:
      'Choose an 8 by 8, 9 by 9, or 10 by 10 grid, then pick Easy, Medium, or Hard piece generation. Easy favours small pieces, while Hard brings large shapes in early.',
    detail: '8, 9, or 10 cells per side, three difficulty levels',
    color: 'green',
  },
];

/** Line bonus table from the engine: index is the number of lines cleared in one placement. */
export const LINE_BONUS = [
  { lines: '1 line', bonus: 10 },
  { lines: '2 lines', bonus: 30 },
  { lines: '3 lines', bonus: 60 },
] as const;

export const COMBO_STEPS: ReadonlyArray<{
  move: string;
  combo: number;
  multiplier: number;
  color: BlockColorName;
}> = [
  { move: 'Clear one line', combo: 1, multiplier: 1, color: 'blue' },
  { move: 'Clear one more line', combo: 2, multiplier: 2, color: 'purple' },
  { move: 'Clear two lines at once', combo: 4, multiplier: 4, color: 'orange' },
  { move: 'Place without a clear', combo: 0, multiplier: 1, color: 'red' },
];

export const COMBO_FACTS = {
  cellPoints: 1,
  maxMultiplier: 10,
  extraLineBonus: 40,
} as const;

export const HOW_IT_WORKS: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: 'Drag a piece from the tray',
    body: 'A placement preview follows your finger across the board, so you see exactly where the piece will land before you let go.',
  },
  {
    title: 'Release over open cells',
    body: 'A completed row or column clears and makes room for the next pieces. Nothing falls into the gap, so the empty space you leave is the plan.',
  },
  {
    title: 'Clear again to keep the combo',
    body: 'Each clear on a following placement raises your multiplier. A placement that clears nothing ends the streak and resets it.',
  },
];

export const PLAY_YOUR_WAY = {
  heading: 'Play it your way',
  intro: 'Motion, sound, and touch are all adjustable, and the same options sit in the pause menu.',
  settings: [
    'Reduced motion',
    'Low effects mode',
    'Sound effects',
    'Background music',
    'Haptics',
  ],
  tutorial:
    'Your first new Classic game opens with a skippable, one move tutorial. You drag a piece into a highlighted gap and watch the row clear. The practice move does not count toward your scores or statistics.',
} as const;

export const FAQ: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'How do combos work in Blockpatch?',
    answer:
      'A line clear starts a combo. Clear at least one row or column on your next placement to keep it going. The combo count goes up by the number of lines you clear, and your multiplier follows it up to a maximum of 10. A placement that clears no lines ends the streak.',
  },
  {
    question: 'How does the Daily puzzle work?',
    answer:
      'Blockpatch uses the date on your device to choose a fixed piece sequence. Players on the same local calendar date get the same sequence, and you get one attempt per day.',
  },
  {
    question: 'Does Blockpatch have a timed mode?',
    answer:
      'Yes. Timed gives you two minutes to score as many points as you can. The run ends when the clock reaches zero, and the points you earned up to that moment stay on the board.',
  },
  {
    question: 'What board sizes can I choose?',
    answer:
      'Classic, Daily, and Timed use the 8 by 8 board. Custom lets you choose 8 by 8, 9 by 9, or 10 by 10, with Easy, Medium, or Hard piece generation.',
  },
  {
    question: 'Does Blockpatch have a tutorial?',
    answer:
      'Yes. The first new Classic game offers a skippable, one move tutorial. You drag a piece into a highlighted gap and see the row clear. The practice move does not count toward your scores or statistics.',
  },
  {
    question: 'Can I resume a Classic game later?',
    answer:
      'Yes. If a Classic game is saved, Continue on the home screen reopens it. Starting a new Classic game from Home asks for confirmation before it replaces the saved run.',
  },
  {
    question: 'Can I reduce motion or turn off sound?',
    answer:
      'Yes. Settings include reduced motion, low effects mode, sound effects, background music, and haptics. These options are also available from the pause menu.',
  },
  {
    question: 'Which devices does Blockpatch support?',
    answer: 'Blockpatch is a block puzzle for Android and iOS, built with React Native.',
  },
];

export const FINAL_CTA = {
  headline: 'Your next clear is one drag away.',
  body: 'Start with a Classic board, try the daily puzzle, or race the two minute clock.',
  primaryCta: { label: 'Explore the four modes', href: '#modes' },
  secondaryCta: { label: 'Read the FAQ', href: '#faq' },
} as const;

export const FOOTER = {
  blurb: 'A drag and drop block puzzle that rewards clean placements and long combos.',
  officialLabel: 'Official Blockpatch website',
  copyright: '2026 Blockpatch. All rights reserved.',
} as const;

/** Words for the full-width marquee band under the hero. Each word maps to a game idea. */
export const MARQUEE_WORDS: ReadonlyArray<string> = [
  'Drag',
  'Place',
  'Clear',
  'Chain the combo',
  'Classic',
  'Daily',
  'Timed',
  'Custom',
];

/** Indexable guide pages. Every fact here is checked against the game engine, not marketing copy. */
export interface GuideSection {
  heading: string;
  paragraphs: ReadonlyArray<string>;
}

export interface GuideDefinition {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: ReadonlyArray<GuideSection>;
  faq: ReadonlyArray<{ question: string; answer: string }>;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Set for how-to guides: the steps shown in structured data. */
}

export const GUIDES: ReadonlyArray<GuideDefinition> = [
  {
    slug: 'how-to-play',
    title: 'How to play Blockpatch',
    description:
      'Learn how to play Blockpatch: drag pieces from the tray onto the grid, clear full rows and columns, and chain combos. A short guide to the rules.',
    h1: 'How to play Blockpatch',
    intro:
      'Blockpatch is a drag and drop block puzzle. Every move places one piece from the tray, and every completed row or column clears. This guide covers the rules in the order you meet them.',
    sections: [
      {
        heading: 'The board and the tray',
        paragraphs: [
          'The standard board is a grid of square cells, 8 by 8. Custom games let you choose a square board from 8 by 8 up to 10 by 10. Below the board sits a tray of three pieces, and each piece is a shape made of square blocks in one color.',
        ],
      },
      {
        heading: 'Placing a piece',
        paragraphs: [
          'Drag a piece over the board and a preview shows where it will land. Release it over open cells to place it. A piece can only land where every one of its blocks fits on empty cells.',
        ],
      },
      {
        heading: 'Clearing rows and columns',
        paragraphs: [
          'A row or column that becomes completely filled clears at once. Blocks do not fall into the gap, so the empty space stays where it is. One placement can clear several lines together.',
        ],
      },
      {
        heading: 'Refilling the tray',
        paragraphs: [
          'You can place the three pieces in any order. After all three are used, the tray refills with three new pieces.',
        ],
      },
      {
        heading: 'When the game ends',
        paragraphs: [
          'The game ends when none of the three pieces left in the tray fits anywhere on the board. Clearing lines before that point makes more room, so plan the space you leave open. In Classic, you can be offered one second chance after a game over.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I have to place the pieces in order?',
        answer:
          'No. Place the three pieces from the tray in any order and in any position where they fit.',
      },
      {
        question: 'What happens to blocks after a line clears?',
        answer:
          'Nothing falls. The cleared cells simply become empty, and the blocks around them stay put.',
      },
    ],
    primary: { label: 'See the four modes', href: '/#modes' },
    secondary: { label: 'Read the combo guide', href: '/combos' },
  },
  {
    slug: 'combos',
    title: 'Blockpatch combos and scoring',
    description:
      'How combos and scoring work in Blockpatch: the line bonus table, the multiplier that grows with each clear, and a worked example.',
    h1: 'Blockpatch combos and scoring',
    intro:
      'A combo is a run of placements that each clear at least one line. The longer the run, the bigger your multiplier, up to a maximum of ten times.',
    sections: [
      {
        heading: 'Points for one placement',
        paragraphs: [
          'Each block cell you place is worth 1 point. Clearing lines adds a line bonus, and the multiplier scales that bonus. For a placement that clears lines: cell points plus line bonus times multiplier.',
        ],
      },
      {
        heading: 'The line bonus',
        paragraphs: [
          'Clearing 1 line in one placement gives a bonus of 10. Clearing 2 lines gives 30, and 3 lines gives 60. Each line beyond three adds 40 more.',
        ],
      },
      {
        heading: 'How the combo grows',
        paragraphs: [
          'The combo count goes up by the number of lines you clear. Clear one line, then one more, and the combo is 2. Clear two lines at once after that, and it becomes 4. The multiplier equals the combo count, capped at 10.',
        ],
      },
      {
        heading: 'When a combo ends',
        paragraphs: [
          'A placement that clears nothing resets the combo to zero. The next clear starts a new combo from one line.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Your combo is 2 and you clear two lines at once. The combo becomes 4, so the multiplier is ×4. The line bonus is 30, which gives 30 × 4 = 120 points, on top of the cells you placed.',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the highest multiplier?',
        answer:
          'The multiplier stops at ×10. Once the combo reaches 10, the multiplier stays at 10 until a placement clears no lines.',
      },
      {
        question: 'Do cell points get multiplied?',
        answer:
          'No. Cell points are added as they are. Only the line bonus is multiplied by the combo.',
      },
    ],
    primary: { label: 'Play Classic', href: '/#modes' },
    secondary: { label: 'How to play', href: '/how-to-play' },
  },
  {
    slug: 'daily-puzzle',
    title: 'Blockpatch daily puzzle',
    description:
      'The Blockpatch daily puzzle gives every player the same piece sequence on the same local date. One attempt per day, so scores are a fair comparison.',
    h1: 'Blockpatch daily puzzle',
    intro:
      'The daily puzzle is a single Blockpatch game that is the same for everyone on the same calendar day. It uses the same board, rules, and scoring as Classic.',
    sections: [
      {
        heading: 'The same pieces for everyone',
        paragraphs: [
          'The daily puzzle uses the date on your device to choose a fixed piece sequence. Players on the same local calendar date get the same pieces in the same order.',
        ],
      },
      {
        heading: 'One attempt per day',
        paragraphs: [
          'Each local date has one daily puzzle. Starting it uses that day\u2019s attempt, and restarting the daily puzzle is not offered.',
        ],
      },
      {
        heading: 'When the puzzle changes',
        paragraphs: [
          'The date comes from your device time zone, so the daily puzzle changes at your local midnight, not at a fixed global time.',
        ],
      },
      {
        heading: 'Leaving and coming back',
        paragraphs: [
          'If you leave a daily run part way through, you can continue it on the same date. The sequence stays the same, so the run picks up where you stopped.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I play yesterday\u2019s puzzle?',
        answer:
          'No. Each date has its own sequence, and the daily puzzle is for the current local date.',
      },
      {
        question: 'Is the daily puzzle harder than Classic?',
        answer:
          'It uses the same rules and scoring as Classic. Only the piece sequence is fixed for the day.',
      },
    ],
    primary: { label: 'Open the daily puzzle', href: '/#modes' },
    secondary: { label: 'Read about combos', href: '/combos' },
  },
];

export const TRUST = {
  heading: 'Fair by design',
  blocks: [
    {
      title: 'The same rules for everyone',
      body: 'Every mode uses the same placement, clearing, and scoring rules, so a point means the same thing in every game.',
    },
    {
      title: 'Scoring you can check',
      body: 'Points come from a short table: a cell point for every block, and a line bonus scaled by your combo. The rules are written down in the guides.',
    },
    {
      title: 'Practice stays separate',
      body: 'The tutorial move does not count toward your scores or statistics, so your records only reflect real games.',
    },
  ],
} as const;

/**
 * The game's settings, as explained on the site. These describe the options in the game
 * itself; the site stores no settings and the previews on the page do not change the game.
 */
export const GAME_SETTINGS: ReadonlyArray<{
  key: 'motion' | 'effects' | 'sfx' | 'music' | 'haptics';
  name: string;
  summary: string;
  color: BlockColorName;
}> = [
  { key: 'motion', name: 'Reduced motion', summary: 'Less movement on screen, so the game feels calmer.', color: 'blue' },
  { key: 'effects', name: 'Low effects mode', summary: 'Fewer particles and flashes for a lighter look.', color: 'pink' },
  { key: 'sfx', name: 'Sound effects', summary: 'Sounds for placing pieces, clearing lines, and building combos.', color: 'yellow' },
  { key: 'music', name: 'Background music', summary: 'A looping track that plays behind the game.', color: 'green' },
  { key: 'haptics', name: 'Haptics', summary: 'Short vibrations on moves, where your device supports them.', color: 'cyan' },
];
