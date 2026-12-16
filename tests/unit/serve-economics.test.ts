/**
 * The serve economics sheet. The numbers a venue reads must follow from the
 * live rum price and the stated assumptions, and the gross profit must be
 * measured the way a bar measures it: on the ex VAT menu price.
 */
import { describe, expect, it } from 'vitest'
import {
  MENU_PRICES_P,
  SEASONAL_TWIST,
  SERVES,
  SERVES_PER_BOTTLE,
  buildCostP,
  exVatP,
  grossProfitPct,
  rumPerServeP,
  servesPerCase,
  twistUpliftP,
} from '@/lib/trade-portal/serve-economics'

describe('serve economics', () => {
  it('gets fourteen 50ml serves from a 700ml bottle', () => {
    expect(SERVES_PER_BOTTLE).toBe(14)
    expect(servesPerCase(6)).toBe(84)
  })

  it('prices a pour from the bottle price', () => {
    // £30.00 ex VAT a bottle, the standard trade rate on a £40 bottle.
    expect(rumPerServeP(3000)).toBe(214)
    // £28.50 ex VAT a bottle, the standard rate inside a six-bottle case.
    expect(rumPerServeP(2850)).toBe(204)
  })

  it('measures gross profit on the ex VAT menu price', () => {
    expect(exVatP(900)).toBe(750)
    const oldStandard = SERVES.find((s) => s.slug === 'the-old-standard')!
    const build = buildCostP(oldStandard, 214)
    expect(build).toBe(238)
    expect(grossProfitPct(1000, build)).toBe(71)
    expect(grossProfitPct(800, build)).toBe(64)
  })

  it('keeps every serve on the sheet inside a sensible range at every menu price', () => {
    for (const serve of SERVES) {
      for (const menu of MENU_PRICES_P) {
        const pct = grossProfitPct(menu, buildCostP(serve, 214))
        expect(pct).toBeGreaterThan(40)
        expect(pct).toBeLessThan(80)
      }
    }
  })

  it('costs the rum by the measure a serve pours', () => {
    const julep = SERVES.find((s) => s.slug === 'jerry-can-julep')!
    // A 50ml pour at £2.14, plus 30p of ingredients.
    expect(buildCostP(julep, 214)).toBe(244)
    // The same serve on a 25ml single: half the rum, the same ingredients.
    expect(buildCostP({ ...julep, rumMl: 25 }, 214)).toBe(137)
  })

  it('has five serves, each with a build, a placement and an assumption a venue can check', () => {
    expect(SERVES).toHaveLength(5)
    for (const serve of SERVES) {
      expect(serve.build.length).toBeGreaterThan(20)
      expect(serve.assumes.length).toBeGreaterThan(10)
      expect(serve.placement.length).toBeGreaterThan(10)
      expect(serve.touches).toBeGreaterThan(0)
      expect(serve.seconds).toBeGreaterThan(0)
      // Every menu line names the rum in full, and none uses a dash the voice rules ban.
      for (const line of [serve.menuShort, serve.menuLong]) {
        expect(line).toContain('Expedition Spiced Rum')
        expect(line).not.toMatch(/[–—!]/)
      }
    }
  })

  it('earns more on a seasonal twist priced a pound over the classic', () => {
    // £11 is £9.17 ex VAT, £10 is £8.33: 84p more, less 10p of extra ingredients.
    expect(twistUpliftP(1000, 100, 10)).toBe(74)
    const base = SERVES.find((s) => s.slug === SEASONAL_TWIST.baseSlug)!
    const classic = buildCostP(base, 214)
    const twist = classic + SEASONAL_TWIST.extraIngredientsP
    const premium = SEASONAL_TWIST.baseMenuP + SEASONAL_TWIST.premiumP
    expect(grossProfitPct(premium, twist)).toBeGreaterThan(grossProfitPct(SEASONAL_TWIST.baseMenuP, classic))
  })
})
