// Resources surfaced on /trade/resources. Two kinds:
//   - 'pdf'  → served from R2 via the /api/trade/resources/[slug] route
//   - 'page' → an in-app print-styled page; the card opens the page directly
// Each resource names the section of the page it sits in. Logos and photographs
// are not listed here: the page takes them from src/lib/media-assets.ts.

import { POSTERS } from './posters'

export const TRADE_RESOURCE_SECTIONS = [
  { id: 'brand', title: 'Brand and product', intro: 'What it is and who makes it. For buyers, managers and anyone writing a menu.' },
  { id: 'pricing', title: 'Pricing and margin', intro: 'What you pay and what a serve earns.' },
  { id: 'bar', title: 'Behind the bar', intro: 'Print these and keep them where the team can see them.' },
  { id: 'print', title: 'Posters and table cards', intro: 'For the bar, the toilets and the tables. Each prints on one A4 sheet, in black or in green contours.' },
] as const

export type TradeResourceSectionId = (typeof TRADE_RESOURCE_SECTIONS)[number]['id']

interface TradeResourceBase {
  slug: string
  title: string
  description: string
  section: TradeResourceSectionId
}

export interface TradePdfResource extends TradeResourceBase {
  kind: 'pdf'
  filename: string
  r2_key: string
}

export interface TradePageResource extends TradeResourceBase {
  kind: 'page'
  href: string
}

export type TradeResource = TradePdfResource | TradePageResource

export const TRADE_RESOURCES: TradeResource[] = [
  {
    kind: 'page',
    slug: 'brand-story',
    section: 'brand',
    title: 'Brand Story',
    description: 'Trade-facing one-pager. Brand, product, production standard, military commitment. For handing to buyers and restaurant operators.',
    href: '/trade/resources/brand-story',
  },
  {
    kind: 'page',
    slug: 'product-fact-sheet',
    section: 'brand',
    title: 'Product Fact Sheet',
    description: 'Formal one-pager for stock managers and sales reps. ABV, awards, bottle and case dimensions, EANs, order codes, dietary, brand.',
    href: '/trade/resources/product-fact-sheet',
  },
  {
    kind: 'page',
    slug: 'tasting-notes',
    section: 'brand',
    title: 'Tasting Notes',
    description: 'Nose, palate, finish, and the IWSC judges’ note. Serves, glassware, pairings and serving temperature for staff training and menu inclusion.',
    href: '/trade/resources/tasting-notes',
  },
  {
    kind: 'page',
    slug: 'dietary-statement',
    section: 'brand',
    title: 'Dietary and Allergen Statement',
    description: 'Versioned, dated statement for venues that get asked. What is in it, what is not, and what the statement rests on.',
    href: '/trade/resources/dietary-statement',
  },
  {
    kind: 'page',
    slug: 'trade-pricing',
    section: 'pricing',
    title: 'Trade Pricing',
    description: 'Per-case and per-bottle pricing across all three tiers, inc and ex VAT. Your tier highlighted.',
    href: '/trade/resources/trade-pricing',
  },
  {
    kind: 'page',
    slug: 'serve-economics',
    section: 'pricing',
    title: 'Serve Economics',
    description: 'What a 50ml pour costs at your trade rate, what the house serves cost built, and the gross profit at £8, £9 and £10. Single bottle and by the case.',
    href: '/trade/resources/serve-economics',
  },
  {
    kind: 'page',
    slug: 'cocktail-cards',
    section: 'bar',
    title: 'Cocktail Recipe Cards',
    description: 'House serves on printable cards. Storm & Spice, Explorers Gold, The Old Standard, Jerry Can Julep. Glass, ingredients and method.',
    href: '/trade/resources/cocktails',
  },
  {
    kind: 'page',
    slug: 'bartenders-guide-pub',
    section: 'bar',
    title: 'Bartender’s Guide: Traditional Pub',
    description: 'Default serves, scripted responses, and the three things to remember for a pub bar.',
    href: '/trade/resources/bartenders-guide/pub',
  },
  {
    kind: 'page',
    slug: 'bartenders-guide-cocktail-bar',
    section: 'bar',
    title: 'Bartender’s Guide: Cocktail Bar',
    description: 'Old Standard and Storm & Spice as the house serves. Craft-aware language, provenance forward.',
    href: '/trade/resources/bartenders-guide/cocktail-bar',
  },
  {
    kind: 'page',
    slug: 'bartenders-guide-nightclub',
    section: 'bar',
    title: 'Bartender’s Guide: Nightclub',
    description: 'Speed-of-service shorthand. Three-word responses where possible.',
    href: '/trade/resources/bartenders-guide/nightclub',
  },
  {
    kind: 'page',
    slug: 'bartenders-guide-hotel',
    section: 'bar',
    title: 'Bartender’s Guide: Hotel & Restaurant',
    description: 'Story-led service. Neat and digestif serves. Longer scripted responses for unhurried guests.',
    href: '/trade/resources/bartenders-guide/hotel',
  },
  ...POSTERS.map(
    (p): TradePageResource => ({
      kind: 'page',
      slug: `poster-${p.slug}`,
      section: 'print',
      title: p.title,
      description: p.description,
      href: `/trade/resources/posters/${p.slug}/`,
    }),
  ),
]

export function findResourceBySlug(slug: string): TradeResource | undefined {
  return TRADE_RESOURCES.find((r) => r.slug === slug)
}
