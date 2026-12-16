// The serve economics sheet: what a pour of Expedition costs a venue at its
// trade price, what each house serve costs built, and what it returns at the
// menu prices a bar charges. The rum price is never held here; the page reads
// it live and passes the pence in, the same way the pricing sheet does, so
// this sheet and checkout cannot disagree. Everything else is a stated
// assumption a venue can swap for its own figure.

export const BOTTLE_ML = 700
export const POUR_ML = 50
export const SERVES_PER_BOTTLE = BOTTLE_ML / POUR_ML

/** Menu prices a venue is likely to charge, inc VAT, in pence. */
export const MENU_PRICES_P = [800, 900, 1000] as const

export interface Serve {
  slug: string
  name: string
  /** The build, as a bartender reads it. */
  build: string
  /** Rum in the glass. Every serve pours 50ml, a UK double, so a bar can use the measures it has. */
  rumMl: number
  touches: number
  seconds: number
  /** Everything in the glass except the rum, ex VAT, in pence. */
  ingredientsP: number
  /** What the ingredient figure assumes, so a venue can check it against its own costs. */
  assumes: string
  /** Where the serve sits for a bar: the speed rail or the cocktail list. */
  placement: string
  /** An allergen a venue must carry onto its menu. */
  contains?: string
}

// Ingredient figures are estimates built from UK catering and drinks wholesaler
// list prices checked in December 2026: mixers by the case of 24, a lime at 27p
// (half for 15ml of juice, an eighth for a wedge), a lemon at 21p, an egg at 25p,
// bitters at about 4p a dash and orange bitters at about 6p.
export const SERVES: Serve[] = [
  {
    slug: 'expedition-and-cola',
    name: 'Expedition and Cola',
    build: '50ml Expedition, 150ml Franklin and Sons cola, no ice.',
    rumMl: 50,
    touches: 2,
    seconds: 30,
    ingredientsP: 77,
    assumes: 'one 200ml bottle of cola at 77p',
    placement: 'Speed rail. The serve the IWSC gave Silver.',
  },
  {
    slug: 'storm-and-spice',
    name: 'Storm & Spice',
    build: '50ml Expedition, 150ml ginger beer, 15ml fresh lime, two dashes of Angostura, built over ice.',
    rumMl: 50,
    touches: 3,
    seconds: 45,
    ingredientsP: 117,
    assumes: 'one 200ml bottle of ginger beer at 89p, half a lime for the juice 14p, a wedge 3p, bitters 8p, ice 3p',
    placement: 'Speed rail. The ginger beer sets the margin.',
  },
  {
    slug: 'the-old-standard',
    name: 'The Old Standard',
    build: '50ml Expedition, 10ml demerara syrup, two dashes of Angostura, one dash of orange bitters, stirred over ice, orange peel.',
    rumMl: 50,
    touches: 3,
    seconds: 60,
    ingredientsP: 24,
    assumes: 'syrup 3p, Angostura 8p, orange bitters 6p, ice 3p, orange peel 4p',
    placement: 'Speed rail at the limit. The highest margin of the five.',
  },
  {
    slug: 'explorers-gold',
    name: 'Explorers Gold',
    build: '50ml Expedition, 25ml honey syrup, 25ml fresh lemon, two dashes of Angostura, egg white, shaken.',
    rumMl: 50,
    touches: 5,
    seconds: 90,
    ingredientsP: 60,
    assumes: 'honey syrup 10p, lemon 12p, bitters 10p, one egg 25p, ice 3p',
    placement: 'Cocktail list, not the speed rail.',
    contains: 'Contains egg.',
  },
  {
    slug: 'jerry-can-julep',
    name: 'Jerry Can Julep',
    build: '50ml Expedition, eight to ten mint leaves, 10ml simple syrup, one dash of Angostura, crushed ice, mint to garnish.',
    rumMl: 50,
    touches: 5,
    seconds: 90,
    ingredientsP: 30,
    assumes: 'mint 20p, syrup 1p, bitters 4p, crushed ice 5p',
    placement: 'Cocktail list. The mint and the crushed ice are the work.',
  },
]

const VAT_DIVISOR = 1.2

/** A VAT-inclusive price in pence, ex VAT. */
export function exVatP(incVatP: number): number {
  return Math.round(incVatP / VAT_DIVISOR)
}

/** What one pour of rum costs from a bottle bought at this ex VAT price. */
export function rumPerServeP(bottleExVatP: number): number {
  return Math.round(bottleExVatP / SERVES_PER_BOTTLE)
}

/** rumP is the cost of a 50ml pour; a serve that pours more is scaled up. */
export function buildCostP(serve: Serve, rumP: number): number {
  return Math.round((rumP * serve.rumMl) / POUR_ML) + serve.ingredientsP
}

/** Gross profit on the ex VAT menu price, the way a bar measures it, as a whole percentage. */
export function grossProfitPct(menuIncVatP: number, buildP: number): number {
  const net = exVatP(menuIncVatP)
  return Math.round(((net - buildP) / net) * 100)
}

/** Serves in a case of this many bottles. */
export function servesPerCase(bottlesPerCase: number): number {
  return bottlesPerCase * SERVES_PER_BOTTLE
}

/**
 * The seasonal twist: a house serve with one thing changed for the season,
 * named on the menu and priced above the classic it is built on. The extra
 * ingredient cost is an allowance for a different bitters or a seasonal
 * syrup, not a costed recipe.
 */
export const SEASONAL_TWIST = {
  baseSlug: 'the-old-standard',
  baseMenuP: 1000,
  premiumP: 100,
  extraIngredientsP: 10,
} as const

/** Extra profit on each serve, ex VAT, when a twist sells at a premium over the classic. */
export function twistUpliftP(baseMenuP: number, premiumP: number, extraIngredientsP: number): number {
  return exVatP(baseMenuP + premiumP) - exVatP(baseMenuP) - extraIngredientsP
}
