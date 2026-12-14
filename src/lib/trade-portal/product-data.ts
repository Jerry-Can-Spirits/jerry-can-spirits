// Single source of truth for Expedition Spiced commercial + physical data
// referenced by the trade resource pages. Where content also appears on the
// consumer site (tasting notes, ingredients), this file mirrors the media kit
// (src/app/contact/media/kit/page.tsx) so the trade-facing version doesn't
// drift. When the product is updated, edit both.

export const EXPEDITION_SPICED = {
  // Product identity
  name: 'Expedition Spiced Rum',
  tagline: 'Caribbean soul, British craft. Veteran-owned.',
  // What a bar orders it as, and what the law calls it. The two differ for a
  // flavoured rum, and every product added here needs both.
  category: 'Spiced rum',
  legal_name: 'Spirit drink',
  base_spirit: 'Caribbean rum',
  abv_percent: 40,
  volume_ml: 700,

  // Production
  distillery: 'our British partner distillery',
  // The country is never stated without the Caribbean base beside it: see
  // docs/PROVENANCE_CHECKLIST.md.
  country_of_production: 'United Kingdom, from a Caribbean rum base',
  producer: 'Macerated by our British partner distillery',
  brand_owner: 'Jerry Can Spirits Ltd',

  // Order codes, as Shopify holds them
  sku: {
    bottle: 'JCSES7040-DP',
    case: 'JCSES7040-DP-X6',
  },

  // What a venue needs to shelve and stock the bottle. The glass supplier's
  // own specification is not kept here.
  bottle: {
    closure: 'Bar top',
    height_mm: 203.8,
    widest_point_mm: 120,
    weight_filled_g: 1630, // 970g of glass and about 660g of spirit
    measures_25ml: 28,
    measures_50ml: 14,
    uk_units: 28,
  },

  case: {
    units_per_case: 6,
    weight_kg: 10.02,
    length_mm: 275,
    width_mm: 182,
    height_mm: 222,
  },

  // No pallet figures. The ones held here until December 2026 described the
  // glass supplier's pallet of empty bottles, not a pallet of ours.

  // Barcodes
  ean: {
    bottle: '5070004142209',
    case: '15070004142206',
  },

  awards: 'IWSC 2026: Bronze for the rum, Silver for the serve with Franklin and Sons cola.',

  // Commercial
  // No price lives here. rrp_p went in Audit 8 PR B; trade_standard_case_p
  // followed it once it was found to have drifted £18 a case behind the shop,
  // quoting £210 while Shopify charged £228 for the same six bottles. The trade
  // sheet now reads both the case and the bottle price live from Shopify, which
  // is the source the order page charges from, so the two cannot disagree.

  // Tasting (mirrored from contact/media/kit)
  tasting: {
    nose:
      'Warm Madagascan vanilla leads with a rich, creamy softness, followed by Ceylon cinnamon and toasted oak, lifted by bright orange peel with clove and allspice in the background.',
    palate:
      'Silky on entry, with a light natural sweetness from agave, then ginger heat and cassia bark developing into layered baking spices.',
    finish: 'Long, warming, and elegantly dry with oak tannins, vanilla, and a flicker of ginger.',
    character: 'Warm spice, on the dry side for a spiced rum. Designed for slow sipping.',
    // The IWSC judges' own note, 2026. Quote it whole and credit it.
    judges_note: 'A hint of coconut leads to vibrant ginger and citrus, with gingerbread and winter spices.',
    pairs_with: 'Dark chocolate, ginger beer, apple cider and citrus.',
  },

  // Ingredients (mirrored from contact/media/kit)
  ingredients:
    'Madagascan vanilla pods, Ceylon cinnamon, ginger, orange peel, cloves, allspice, cassia bark, agave syrup, glucose syrup, bourbon oak.',

  // Dietary
  // What the producer declared in writing for Batch 001. Nothing here has been
  // laboratory tested, so nothing is described as "free from".
  dietary: {
    suitable_for: 'Suitable for vegans and vegetarians.',
    contains_no: 'Contains no gluten-containing cereals, milk or nuts as ingredients.',
    declared_allergens: 'None.',
    applies_to: 'Batch 001',
  },

  // Serving recommendations
  serving: {
    bottle_storage: 'Room temperature, away from direct sunlight.',
    glassware_neat: 'Rocks glass or a tasting glass.',
    glassware_ice: 'Rocks glass, single large-format ice cube.',
    glassware_long: 'Highball.',
    neat_serve: '50ml in a rocks glass or a tasting glass, at room temperature.',
    cola_serve:
      'Expedition Spiced and Franklin and Sons cola. IWSC 2026 Silver, judged with no ice and no garnish.',
    house_ice_serve:
      'Double measure over a large-format ice cube in a rocks glass. Fresh orange peel expressed and dropped in.',
    house_long_serve:
      'Storm & Spice. Double measure of Expedition Spiced, ginger beer, fresh lime, two dashes of Angostura bitters. Built tall over cubed ice in a highball. Sub ginger ale for a softer build if the guest prefers.',
    temperature_note:
      'Bottle kept at room temperature. Served to customer preference using ice to chill rather than refrigeration.',
  },
} as const

// Account tiers. The names match the `tier` column on trade_accounts (migration
// 0013). Tiers no longer set price — since migration 0075 every venue is on one
// flat rate — but the column is kept because it still records which accounts are
// the large ones, which nothing else does.
export type TradeTier = 'intro' | 'standard' | 'partner'

// One price as the sheet shows it: list and trade, ex and inc VAT.
//
// Built from whatever price is passed in rather than from a constant. The
// constant this replaced had drifted £18 a case behind Shopify before anyone
// noticed, and a trade sheet that undercuts the checkout is worse than no sheet.
export interface PriceRow {
  key: 'rrp' | 'trade'
  label: string
  discount_pct: number
  /** What the Discount column prints: "10% off", "£48.00 off", or "—". */
  discount_label: string
  inc_vat_p: number
  ex_vat_p: number
}

const VAT_DIVISOR = 1.2

function makeRow(
  key: PriceRow['key'],
  label: string,
  incVatP: number,
  discount_pct: number,
  discount_label: string,
): PriceRow {
  return {
    key,
    label,
    discount_pct,
    discount_label,
    inc_vat_p: incVatP,
    // Derived from the rounded inc-VAT figure rather than the raw base, so the
    // two columns of a row always describe the same penny.
    ex_vat_p: Math.round(incVatP / VAT_DIVISOR),
  }
}

// The two rows the sheet shows for any product: what it lists at, and what this
// account pays. The handle decides whether an amount-off rule covers the
// product at all; without one, no discount is shown, because a sheet that
// promises a price checkout will not honour is the fault this file exists to
// prevent.
export function priceRows(
  baseIncVatP: number,
  rule: TradeDiscountRule | null = TRADE_DISCOUNT_RULES[TRADE_DISCOUNT_CODE],
  handle?: string,
): PriceRow[] {
  const tradeP = tradePricePence(rule, baseIncVatP, handle)
  const off = baseIncVatP - tradeP
  const pct = rule?.kind === 'percent' ? rule.percent : baseIncVatP > 0 ? Math.round((off / baseIncVatP) * 100) : 0
  const label = off <= 0 ? '—' : rule?.kind === 'percent' ? `${rule.percent}% off` : `${formatPence(off)} off`
  return [
    makeRow('rrp', 'List price', baseIncVatP, 0, '—'),
    makeRow('trade', 'Your trade price', tradeP, off <= 0 ? 0 : pct, label),
  ]
}

// '228.00', as Shopify returns a money amount, to 22800 pence. Rounded rather
// than truncated: a float that lands on 227.99999 must not lose a penny.
export function toPence(amount: string): number {
  return Math.round(parseFloat(amount) * 100)
}

// The single trade discount, applied to every account whatever its tier
// (confirmed with Dan 25 Aug 2026). It replaces the TRADE-INTRO /
// TRADE-PARTNER-1/2/3 ladder, which priced small orders out of a discount
// altogether: every code carried a £100 minimum and none of them covered the
// single bottle, so a one- or two-bottle order — most first orders — reached no
// discount at all while the pricing sheet quoted it a tier rate.
//
// TRADE10 has no minimum and covers the single bottle. It mirrors the live
// Shopify code: change both together or neither. The old ladder's percentages
// were already drifting from Shopify in this file, which is the other reason
// there is now only one number to keep in step.
export const TRADE_DISCOUNT_CODE = 'TRADE10' as const
export const TRADE_DISCOUNT_PCT = 10

// How a Shopify discount code prices the portal, so the order form and the
// pricing sheet show what checkout will charge. Each entry mirrors a live code:
// change both together or neither. `summary` is the phrase the order form
// prints as "<summary> applied."
export type TradeDiscountRule =
  | { code: string; kind: 'percent'; percent: number; summary: string }
  | { code: string; kind: 'amountOff'; pencePerItem: number; handles: readonly string[]; summary: string }

export const TRADE_DISCOUNT_RULES: Record<string, TradeDiscountRule> = {
  [TRADE_DISCOUNT_CODE]: {
    code: TRADE_DISCOUNT_CODE,
    kind: 'percent',
    percent: TRADE_DISCOUNT_PCT,
    summary: `${TRADE_DISCOUNT_PCT}% trade discount`,
  },
  // A 15% rate agreed with one venue (1 Oct 2026). Same scope as TRADE10:
  // bottle, case and barware, no minimum. Mirrors the Shopify code TRADE15.
  TRADE15: {
    code: 'TRADE15',
    kind: 'percent',
    percent: 15,
    summary: '15% trade discount',
  },
  // A bespoke case price agreed with one venue (1 Oct 2026): £48 off each
  // six-bottle case, so a £228 case is £180, £150 ex VAT, £25 a bottle. The
  // Shopify code is a fixed amount scoped to the case product, because the
  // percentage that gets there (21.0526%) lands a penny out. Single bottles and
  // barware go through at list price, and the portal says so.
  TRADECASE150: {
    code: 'TRADECASE150',
    kind: 'amountOff',
    pencePerItem: 4800,
    handles: ['jerry-can-spirits-expedition-pack-spiced-rum-6-bottles'],
    summary: 'Case price of £180 (£150 ex VAT)',
  },
}

/** The pricing rule for an account's discount code, or null for an unknown code. */
export function tradeRule(code: string | null | undefined): TradeDiscountRule | null {
  return code ? (TRADE_DISCOUNT_RULES[code] ?? null) : null
}

/** The discount columns on a trade_accounts row (migration 0079). */
export interface AccountDiscountRow {
  discount_code: string
  discount_kind?: string | null
  discount_value?: number | null
  discount_handles?: string | null
}

/**
 * The pricing rule for an account, from the rule stored on its row.
 *
 * Since migration 0079 the kind and value live on the account and the code is
 * the venue's own (VICTORY15, SAXTYS180), so a new venue needs no entry in the
 * table above. A row with no stored rule falls back to that table, which still
 * describes the shared codes.
 */
export function ruleForAccount(a: AccountDiscountRow): TradeDiscountRule | null {
  if (a.discount_kind === 'percent' && a.discount_value) {
    return { code: a.discount_code, kind: 'percent', percent: a.discount_value, summary: `${a.discount_value}% trade discount` }
  }
  if (a.discount_kind === 'amountOff' && a.discount_value) {
    let handles: string[] = []
    try {
      const parsed: unknown = JSON.parse(a.discount_handles ?? '[]')
      if (Array.isArray(parsed)) handles = parsed.filter((h): h is string => typeof h === 'string')
    } catch {
      handles = []
    }
    return {
      code: a.discount_code,
      kind: 'amountOff',
      pencePerItem: a.discount_value,
      handles,
      summary: `${formatPence(a.discount_value)} off each case`,
    }
  }
  return tradeRule(a.discount_code)
}

// What a product costs this account, in pence inc VAT. An amount-off rule only
// applies to the handles it names; without a handle it is treated as not
// covered, so a caller that cannot say what it is pricing never shows a cut.
export function tradePricePence(rule: TradeDiscountRule | null, baseIncVatP: number, handle?: string): number {
  if (!rule) return baseIncVatP
  if (rule.kind === 'percent') return Math.round(baseIncVatP * (1 - rule.percent / 100))
  if (handle === undefined || !rule.handles.includes(handle)) return baseIncVatP
  return Math.max(0, baseIncVatP - rule.pencePerItem)
}

export function formatPence(p: number): string {
  return `£${(p / 100).toFixed(2)}`
}
