import type { ShelfId, VesselType } from './types'

export const SHELVES: { id: ShelfId; label: string }[] = [
  { id: 'spirits', label: 'Spirits' },
  { id: 'wines-liqueurs', label: 'Wines & Liqueurs' },
  { id: 'mixers', label: 'Mixers & syrups' },
  { id: 'fresh', label: 'Fresh & juice' },
  { id: 'bitters', label: 'Bitters & aromatics' },
]

// Ingredient category -> shelf. Categories absent here (garnishes) are excluded.
export const CATEGORY_TO_SHELF: Record<string, ShelfId> = {
  spirits: 'spirits',
  liqueurs: 'wines-liqueurs',
  'creme-liqueurs': 'wines-liqueurs',
  'anise-herbal': 'wines-liqueurs',
  wine: 'wines-liqueurs',
  // The Champagne ingredient carries its own `champagne` category; without this
  // it would be non-shelvable and silently drop out of every sparkling cocktail.
  champagne: 'wines-liqueurs',
  fortified: 'wines-liqueurs',
  mixers: 'mixers',
  fresh: 'fresh',
  bitters: 'bitters',
  aromatics: 'bitters',
}

// Ingredient category -> the vessel most things in it come in. VESSEL_BY_SLUG
// below overrides it for an ingredient that comes in something else.
export const CATEGORY_TO_VESSEL: Record<string, VesselType> = {
  spirits: 'spirit',
  wine: 'wine',
  champagne: 'wine',
  fortified: 'wine',
  liqueurs: 'liqueur',
  'creme-liqueurs': 'liqueur',
  'anise-herbal': 'liqueur',
  fresh: 'fruit',
  mixers: 'mixer',
  bitters: 'dash',
  aromatics: 'dash',
}

// Parents that mean "any of these will do".
//
// A branded soda names its generic as parent — Fever-Tree Premium Soda Water
// under Soda Water — and owning the generic genuinely satisfies a recipe that
// named the brand. The tool hides the brand and matches on the generic.
//
// A parent is not always that relationship. Eighteen syrups name Syrups as
// their parent, which is a shelf grouping rather than a substitution: orgeat is
// not maple syrup, and treating a Trinidad Sour as makeable by anyone holding
// any syrup would be wrong.
//
// So the rule is a short list of parents that ARE drop-in generics, rather than
// a long list of the products beneath them. A new Fever-Tree tonic parented to
// Tonic Water is handled the day it is parented, with no change here.
//
// Gin is on the list and the other spirits are not, which is a judgement about
// how people actually stock a cupboard rather than about how different the
// liquids are. Nobody buys London Dry and Old Tom so they can make a Tom
// Collins correctly; plenty of people own white and spiced rum as separate
// bottles, and telling someone with only spiced rum that they can make a
// Daiquiri would be wrong. The recipe page still names the gin it wants, so the
// detail is not lost — it just stops standing between a home bar and a match.
export const INTERCHANGEABLE_PARENTS: ReadonlySet<string> = new Set([
  'soda-water',
  'tonic-water',
  'cola',
  'lemonade',
  'ginger-ale',
  'ginger-beer',
  'grapefruit-soda',
  'gin',
])

// Families where any bottle answers for any other, named by the slug at the top
// of the tree. Membership is the parent chain below that root, so a new rum
// added with a parent joins without a change here.
//
// This is a decision about the question the tool is answering. A Dark 'n'
// Stormy names Gosling's because the name is Gosling's trademark, and the
// recipe page says so. Almost nobody stands in their kitchen and clicks
// Gosling's: they click dark rum, ginger beer and lime, and they pour the rum
// they own. Holding the tool to the brand would answer a question no one asked
// and hide a drink they can plainly make.
//
// The same reasoning covers rye against bourbon. They are not interchangeable
// in a Manhattan and the page will say so; at home, on a Tuesday, the bottle on
// the shelf wins. Vermouth is deliberately absent: sweet and dry are not two
// versions of one thing, and a Martini poured with sweet vermouth is a
// different drink rather than a near miss.
export const INTERCHANGEABLE_FAMILIES: ReadonlySet<string> = new Set(['rum', 'whisky'])

// Pages that answer for each other with no parent between them. Soda water and
// sparkling water are two pages because the liquids differ (soda water carries
// added mineral salts), but in a highball either bottle does the job, so a bar
// holding one can make a recipe that names the other (decision of 11 Oct 2026).
export const INTERCHANGEABLE_GROUPS: ReadonlyArray<readonly string[]> = [['soda-water', 'sparkling-water']]

// Quick-start bottles shown lit-ready on each shelf: the bottles a typical home
// bar actually holds. Curated by slug rather than derived by recipe frequency,
// which over-rewards cocktail-darlings (Benedictine, Cognac, Chartreuse) that
// few homes stock. The set is also seeded so the drinks people recognise —
// Daiquiri, Margarita, Cosmopolitan, Long Island Iced Tea, Woo Woo, Hurricane,
// Piña Colada — are all buildable straight from the defaults, giving a new
// visitor an early win and a nudge toward the next bottle. Everything else stays
// one tap away via search.
export const COMMON_DEFAULTS: ReadonlySet<string> = new Set([
  // Spirits
  'gin',
  'vodka',
  'white-rum',
  'dark-rum',
  'spiced-rum',
  'whiskey-bourbon',
  'whisky-scotch',
  'tequila',
  // Wines & liqueurs
  'triple-sec',
  'sweet-vermouth',
  'dry-vermouth',
  'campari',
  'aperol',
  'prosecco',
  'peach-schnapps',
  // Mixers & syrups
  'soda-water',
  'tonic-water',
  'cola',
  'ginger-beer',
  'ginger-ale',
  'simple-syrup',
  'grenadine',
  'passion-fruit-syrup',
  // Fresh & juice
  'fresh-lime-juice',
  'fresh-lemon-juice',
  'fresh-orange-juice',
  'fresh-cranberry-juice',
  'fresh-pineapple-juice',
  'fresh-mint',
  // Bitters & aromatics. Angostura stood alone here when the tool was built;
  // these are the others that more than one recipe now calls for (10 Dec 2026).
  'angostura-bitters',
  'orange-bitters',
  'peychauds-bitters',
  'chocolate-bitters',
  'tabasco',
  'salt',
])

// Every bar is assumed to have these; they never count against a match.
// Confirm these slugs exist in Sanity before relying on them.
export const ASSUMED_BASIC_SLUGS: string[] = ['water', 'ice', 'hot-water']

// Ingredient pages folded into a parent page (ingredient programme P4b, 10 Oct
// 2026) that a saved bar (stored by Sanity id) or a shared link (by slug) may
// still name. Only these two ever stood on a shelf; the other folded pages were
// garnishes, which the tool never lists.
export const FOLDED_BAR_INGREDIENTS: Readonly<Record<string, string>> = {
  'pineapple-chunks': 'pineapple',
  '532542de-8727-491a-9b5c-105ca1bc7b11': 'pineapple',
  'red-chilli-pepper': 'chilli',
  'ingredient-red-chilli-pepper': 'chilli',
  // Renamed rather than folded (11 Oct 2026): the id is unchanged, so only a
  // shared link naming the old slug needs the alias.
  'cherry-liqueur-cherry-brandy-style': 'cherry-brandy',
}

/** The id of the page a folded slug or id now lives on, if it was folded. */
export function foldedTo(key: string, idBySlug: ReadonlyMap<string, string>): string | undefined {
  const parent = FOLDED_BAR_INGREDIENTS[key]
  return parent ? idBySlug.get(parent) : undefined
}

export function shelfForCategory(category: string): ShelfId | null {
  return CATEGORY_TO_SHELF[category] ?? null
}

export function vesselForCategory(category: string): VesselType {
  return CATEGORY_TO_VESSEL[category] ?? 'spirit'
}

// What an ingredient actually comes in, read from its slug, first match wins.
// A shelf holds a mix of shapes because a real one does: orange juice is a
// carton beside a mint sprig, and grenadine is a syrup bottle beside the cola
// (Dan, 10 Dec 2026). Syrups come first so that honey syrup is a bottle and
// honey a jar; the flower waters come before the plain waters for the same
// reason.
const VESSEL_BY_SLUG: [RegExp, VesselType][] = [
  [/syrup|cordial|grenadine|orgeat|-mix$/, 'syrup'],
  [/ice-cream|sorbet|^honey$|marmalade|preserve|sugar(?!-cane)|^salt$|^butter$|brine|puree/, 'jar'],
  [/sauce|tabasco|extract|vinegar|flower-water|rose-water|saline/, 'dash'],
  [/juice|milk|cream/, 'carton'],
  // Tea and coffee are brewed, so they stand as a cup and saucer. Not a carton:
  // tea in a carton is not how it is bought here (Dan, 10 Dec 2026).
  [/tea$|^coffee$/, 'cup'],
  [/red-bull/, 'can'],
  [/alcohol-free/, 'spirit'],
  [/mint|basil|coriander/, 'herb'],
  [/^egg/, 'egg'],
]

export function vesselFor(slug: string, category: string): VesselType {
  return VESSEL_BY_SLUG.find(([pattern]) => pattern.test(slug))?.[1] ?? vesselForCategory(category)
}
