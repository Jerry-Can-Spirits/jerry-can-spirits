// Pieces a venue prints from the trade portal: posters, table tent cards,
// shelf and menu strips, and a card for the till. Each one is words on a
// ground, in two styles: black, and the green contours with gold lettering
// used on the social posts. Every piece prints on one A4 sheet with no margin.
//
// Rules the words keep: no price (a venue writes its own in the blank box),
// nothing that encourages drinking more or faster, and the full charity
// statement wherever the 5% is mentioned.

import { CHARITY_STATEMENT_FULL } from '@/lib/charity'

export type PosterStyle = 'black' | 'green'

export const POSTER_STYLES: { value: PosterStyle; label: string }[] = [
  { value: 'black', label: 'Black' },
  { value: 'green', label: 'Green contours' },
]

// How the A4 sheet is used. 'a4' is one poster. 'tent' is two faces, the top
// one upside down, folded across the middle to stand on a table. 'strip' is
// five strips to cut out. 'a6' is four cards to cut out.
export type PosterFormat = 'a4' | 'tent' | 'strip' | 'a6'

export const POSTER_FORMATS: Record<PosterFormat, { label: string; help: string }> = {
  a4: {
    label: 'A4 poster',
    help: 'Prints on A4. If it comes out with a white border or without its colour, set margins to None and tick Background graphics in the print window.',
  },
  tent: {
    label: 'Table tent card',
    help: 'Print on A4 card, with margins set to None and Background graphics ticked in the print window. Fold it in half across the middle and stand it on the table. The top half is upside down on purpose.',
  },
  strip: {
    label: 'Strip, five to a sheet',
    help: 'Print on A4, with margins set to None and Background graphics ticked in the print window. Cut along the dashed lines.',
  },
  a6: {
    label: 'A6 card, four to a sheet',
    help: 'Print on A4 card, with margins set to None and Background graphics ticked in the print window. Cut the sheet into four.',
  },
}

export interface PosterRow {
  label: string
  text?: string
  /** A blank box beside the row for the venue to write its price in. */
  priceBox?: boolean
}

export interface PosterFace {
  /** The big lines, one per row. */
  headline: string[]
  /** The italic lines under the headline. */
  strap?: string[]
  /** A list under the strap: serves, a recipe, questions. */
  rows?: PosterRow[]
  /** The label of a blank box the venue writes in. */
  writeIn?: string
  product?: string
  details?: string[]
  call?: string
  /** Printed upside down at the foot: quiz answers. */
  upsideDown?: string
}

export interface Poster {
  slug: string
  title: string
  /** One line for the resources page: what it is and where it goes. */
  description: string
  format: PosterFormat
  /** One face, or two for a tent card that says something different on each side. */
  faces: PosterFace[]
  /** Small print at the foot of every face. */
  foot: string[]
}

const DRINKAWARE = 'Please drink responsibly. drinkaware.co.uk'
const WITH_CHARITY = [CHARITY_STATEMENT_FULL, DRINKAWARE]
const PLAIN = [DRINKAWARE]

const NINE_FLAVOURS: PosterFace = {
  headline: ['Vanilla. Cinnamon. Allspice.', 'Clove. Orange peel. Cassia.', 'Ginger. Agave. Bourbon oak.'],
  strap: ['That’s what’s actually in it.', 'Not flavourings. Ingredients.'],
  product: 'Expedition Spiced',
}

const MEDAL_SERVE: PosterFace = {
  headline: ['Expedition and cola.', 'No ice. No garnish.'],
  strap: ['That is how the judges had it.', 'IWSC 2026 Silver.'],
  product: 'Expedition Spiced',
  details: ['With Franklin and Sons cola'],
}

// The five house serves, each worded once and used on both the menus and the
// single-serve posters, so a venue can pick the ones it pours.
const SERVES = {
  cola: {
    label: 'With cola',
    text: 'Over plenty of ice. The judges had it without, and gave it Silver at the IWSC 2026.',
  },
  storm: { label: 'Storm & Spice', text: 'Ginger beer, fresh lime and bitters, over ice.' },
  gold: {
    label: 'Explorers Gold',
    text: 'Shaken with honey, fresh lemon and bitters, with a soft foam on top. Contains egg.',
  },
  oldStandard: { label: 'The Old Standard', text: 'Stirred with demerara and bitters, over one large cube. Orange peel.' },
  julep: { label: 'Jerry Can Julep', text: 'Fresh mint, a little sugar and a dash of bitters, over crushed ice.' },
} satisfies Record<string, PosterRow>

const MENU_DETAILS = ['Jerry Can Spirits · A British spirits house · Veteran-owned']

function servePoster(slug: string, title: string, face: Omit<PosterFace, 'product' | 'call' | 'writeIn'>): Poster {
  return {
    slug,
    title: `Serve Poster: ${title}`,
    description: `${title} on its own, with a box for your price. Put up the serves you pour.`,
    format: 'a4',
    faces: [{ ...face, product: 'Expedition Spiced', writeIn: 'Price', call: 'Ask at the bar' }],
    foot: PLAIN,
  }
}

export const POSTERS: Poster[] = [
  // Menus and single serves
  {
    slug: 'menu-five-serves',
    title: 'Menu: Five Serves',
    description: 'The five house serves, with a box beside each for your price. Frame it, clip it into a menu or stand it on the bar.',
    format: 'a4',
    faces: [
      {
        headline: ['Expedition Spiced'],
        strap: ['Five ways to have it.'],
        rows: Object.values(SERVES).map((s) => ({ ...s, priceBox: true })),
        details: MENU_DETAILS,
        call: 'Ask at the bar',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'menu-two-serves',
    title: 'Menu: Two Quick Serves',
    description: 'Cola and Storm & Spice only, with your prices. For bars where the pour has to be quick.',
    format: 'a4',
    faces: [
      {
        headline: ['Expedition Spiced'],
        strap: ['Two ways to have it.'],
        rows: [SERVES.cola, SERVES.storm].map((s) => ({ ...s, priceBox: true })),
        details: MENU_DETAILS,
        call: 'Ask at the bar',
      },
    ],
    foot: PLAIN,
  },
  servePoster('serve-cola', 'With Cola', {
    headline: ['Expedition and cola.'],
    strap: ['Over plenty of ice.', 'The judges had it without, and gave it Silver.'],
    details: ['IWSC 2026 Silver, with Franklin and Sons cola'],
  }),
  servePoster('serve-storm-and-spice', 'Storm & Spice', {
    headline: ['Storm & Spice'],
    strap: ['Expedition Spiced, ginger beer,', 'fresh lime and bitters, over ice.'],
  }),
  servePoster('serve-explorers-gold', 'Explorers Gold', {
    headline: ['Explorers Gold'],
    strap: ['Shaken with honey, fresh lemon and bitters.', 'A soft foam on top.'],
    details: ['Contains egg.'],
  }),
  servePoster('serve-old-standard', 'The Old Standard', {
    headline: ['The Old Standard'],
    strap: ['Stirred with demerara and bitters.', 'One large cube. Orange peel.'],
  }),
  servePoster('serve-julep', 'Jerry Can Julep', {
    headline: ['Jerry Can Julep'],
    strap: ['Fresh mint, a little sugar and a dash of bitters.', 'Over crushed ice.'],
  }),

  // Behind and above the bar
  {
    slug: 'ingredients',
    title: 'Bar Poster: What Is In It',
    description: 'What is in the bottle, in nine words. For the wall behind the bar.',
    format: 'a4',
    faces: [
      {
        ...NINE_FLAVOURS,
        details: [
          'Caribbean soul · British craft · No artificial flavourings',
          'Veteran-owned · 5% of profits to Combat Stress',
        ],
        call: 'Ask at the bar',
      },
    ],
    foot: WITH_CHARITY,
  },
  {
    slug: 'judged',
    title: 'Bar Poster: Judged, Not Claimed',
    description: 'The two IWSC 2026 medals. The one claim on the wall that somebody else made.',
    format: 'a4',
    faces: [
      {
        headline: ['Bronze for the rum.', 'Silver with cola.'],
        strap: ['IWSC 2026.', 'Judged, not claimed.'],
        product: 'Expedition Spiced',
        details: [
          'International Wine and Spirit Competition 2026',
          'Silver for the serve with Franklin and Sons cola',
        ],
        call: 'Ask at the bar',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'medal-serve',
    title: 'Bar Poster: The Medal Serve',
    description: 'Expedition and cola, as the judges had it. Tells a guest exactly what to order.',
    format: 'a4',
    faces: [{ ...MEDAL_SERVE, call: 'Ask for the medal serve' }],
    foot: PLAIN,
  },
  {
    slug: 'veterans',
    title: 'Bar Poster: Built By Veterans',
    description: 'Who is behind the bottle and where 5% of the profit goes.',
    format: 'a4',
    faces: [
      {
        headline: ['Built by veterans.'],
        strap: ['Founded by two Royal Signals veterans.', '5% of profits go to Combat Stress.'],
        product: 'Expedition Spiced',
        details: ['Jerry Can Spirits · A British spirits house'],
        call: 'Ask at the bar',
      },
    ],
    foot: WITH_CHARITY,
  },
  {
    slug: 'shelf-strip',
    title: 'Shelf Strip',
    description: 'One line for the back-bar shelf, under the bottle. Five to a sheet.',
    format: 'strip',
    faces: [{ headline: ['Seven real spices. Ask for Expedition.'] }],
    foot: PLAIN,
  },
  {
    slug: 'menu-strip',
    title: 'Menu Strip',
    description: 'The medals in one line, sized to clip into a printed menu. Five to a sheet.',
    format: 'strip',
    faces: [{ headline: ['Expedition Spiced. IWSC 2026 Bronze. Silver with cola.'] }],
    foot: PLAIN,
  },

  // Toilets, where people have a minute to read
  {
    slug: 'jerry-can',
    title: 'Poster: The Jerry Can',
    description: 'Where the name comes from. A story, not a sales line. For the toilets or a corridor.',
    format: 'a4',
    faces: [
      {
        headline: ['Designed in 1937.', 'Still in service.'],
        strap: ['Some things are built properly', 'the first time.'],
        product: 'The jerry can',
        details: ['We took the name, and the standard.'],
        call: 'Expedition Spiced. At the bar.',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'black-tot-day',
    title: 'Poster: Black Tot Day',
    description: 'The day the Royal Navy rum ration ended, and the date the company was founded.',
    format: 'a4',
    faces: [
      {
        headline: ['31 July 1970.'],
        strap: ['The Royal Navy poured its last daily rum ration.', 'They call it Black Tot Day.'],
        product: 'Jerry Can Spirits',
        details: ['Founded on 31 July 2025.', 'Fifty-five years later, to the day.'],
        call: 'Expedition Spiced. At the bar.',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'name-the-seven',
    title: 'Poster: Name The Seven',
    description: 'The seven spices with letters missing. Sends a guest back to the bar with a question.',
    format: 'a4',
    faces: [
      {
        headline: ['Name the seven.'],
        strap: ['Seven real spices go into Expedition Spiced.'],
        rows: [
          { label: 'V _ N _ L L _' },
          { label: 'C _ N N _ M _ N' },
          { label: 'G _ N G _ R' },
          { label: '_ R _ N G E   P _ _ L' },
          { label: 'C L _ V _' },
          { label: '_ L L S P _ C _' },
          { label: 'C _ S S _ _' },
        ],
        call: 'Answers at the bar',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'get-home',
    title: 'Poster: Get Home',
    description: 'A blank box for your local taxi number. Useful to you, and it backs the sensible choice.',
    format: 'a4',
    faces: [
      {
        headline: ['The best round', 'is the one you remember.'],
        strap: ['Get home safe.'],
        writeIn: 'Local taxi',
      },
    ],
    foot: PLAIN,
  },

  // Tables
  {
    slug: 'three-serves',
    title: 'Tent Card: Three Serves',
    description: 'Cola, Storm & Spice and The Old Standard, with a blank box beside each for your price.',
    format: 'tent',
    faces: [
      {
        headline: ['Expedition Spiced'],
        strap: ['Three ways to have it.'],
        rows: [
          { label: 'With cola', text: 'No ice, no garnish. IWSC 2026 Silver.', priceBox: true },
          { label: 'Storm & Spice', text: 'Ginger beer, fresh lime and bitters, over ice.', priceBox: true },
          { label: 'The Old Standard', text: 'Stirred with demerara and bitters. Orange peel.', priceBox: true },
        ],
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'two-sided',
    title: 'Tent Card: Flavours And Medal',
    description: 'The nine flavours on one side, the medal serve on the other.',
    format: 'tent',
    faces: [NINE_FLAVOURS, MEDAL_SERVE],
    foot: PLAIN,
  },
  {
    slug: 'after-dinner',
    title: 'Tent Card: After Dinner',
    description: 'The slow serve, with dark chocolate. For restaurants and hotels.',
    format: 'tent',
    faces: [
      {
        headline: ['After dinner.'],
        strap: ['Over one large cube, with orange peel.', 'With dark chocolate.'],
        product: 'Expedition Spiced',
        call: 'Ask your server',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'make-it-at-home',
    title: 'Tent Card: Make It At Home',
    description: 'The Storm & Spice recipe and the Field Manual address. Takes the drink home.',
    format: 'tent',
    faces: [
      {
        headline: ['Storm & Spice'],
        strap: ['Make it at home.'],
        rows: [
          { label: '50ml Expedition Spiced · 150ml ginger beer' },
          { label: '15ml fresh lime · Two dashes of Angostura bitters' },
          { label: 'Build over ice in a tall glass.' },
        ],
        call: 'jerrycanspirits.co.uk/field-manual/',
      },
    ],
    foot: PLAIN,
  },
  {
    slug: 'quiz',
    title: 'Tent Card: Five For The Table',
    description: 'Five questions on rum and the Royal Navy, answers upside down. For quiz night.',
    format: 'tent',
    faces: [
      {
        headline: ['Five for the table.'],
        rows: [
          { label: '1. What was the Royal Navy’s daily rum ration called?' },
          { label: '2. On what date was the last one poured?' },
          { label: '3. What is that day known as?' },
          { label: '4. Which admiral gave grog its name?' },
          { label: '5. In what year was the jerry can designed?' },
        ],
        upsideDown: '1. The tot.  2. 31 July 1970.  3. Black Tot Day.  4. Edward Vernon, known as Old Grog.  5. 1937.',
      },
    ],
    foot: PLAIN,
  },

  // For the team
  {
    slug: 'staff-card',
    title: 'Staff Card For The Till',
    description: 'Three things to remember, on a card that sits by the till. Four to a sheet.',
    format: 'a6',
    faces: [
      {
        headline: ['Expedition Spiced'],
        strap: ['Three things to remember.'],
        rows: [
          { label: 'Real spices and bourbon oak on a Caribbean rum base. No artificial flavourings.' },
          { label: 'IWSC 2026: Bronze for the rum, Silver for the serve with cola.' },
          { label: 'Veteran-owned. 5% of profits to Combat Stress.' },
        ],
      },
    ],
    foot: WITH_CHARITY,
  },
  {
    slug: 'veterans-card',
    title: 'Bar Card: Built By Veterans',
    description: 'Who is behind the bottle, for the bar top, by the till or in a small stand. Four to a sheet.',
    format: 'a6',
    faces: [
      {
        headline: ['Built by veterans.'],
        strap: [
          'Jerry Can Spirits was founded by two Royal Signals veterans.',
          'We back Combat Stress, the veterans’ mental health charity.',
        ],
        rows: [
          {
            label:
              'Expedition Spiced is our first spirit. Seven real spices, two natural sweeteners and bourbon oak, on a Caribbean rum base.',
          },
        ],
        details: ['Jerry Can Spirits · A British spirits house'],
        call: 'Ask for it at the bar',
      },
    ],
    foot: WITH_CHARITY,
  },
  {
    slug: 'chalkboard',
    title: 'Chalkboard Wording',
    description: 'Three lines to copy onto your own board. Keep the sheet behind the bar.',
    format: 'a4',
    faces: [
      {
        headline: ['For your board.'],
        strap: ['Copy any of these as written.'],
        rows: [
          { label: 'Expedition Spiced. Seven real spices. Ask us.' },
          { label: 'Expedition and cola. IWSC 2026 Silver.' },
          { label: 'Storm & Spice. Expedition, ginger beer, fresh lime.' },
        ],
      },
    ],
    foot: PLAIN,
  },
]

export function findPoster(slug: string): Poster | undefined {
  return POSTERS.find((p) => p.slug === slug)
}
