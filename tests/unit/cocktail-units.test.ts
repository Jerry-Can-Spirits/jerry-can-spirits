import { describe, expect, it } from 'vitest'
import { amountToMl, formatUnitsPerServe, servingsCount, ukUnitsPerServe } from '@/lib/cocktail-units'

const ing = (amount: string, abvPercent: number | null, legalCategory: string | null = 'spirit', ref = true) => ({
  amount,
  ingredientRef: ref ? { abvPercent, legalCategory } : undefined,
})

describe('amountToMl', () => {
  it('reads millilitres, with or without a space, "about" or "(optional)"', () => {
    expect(amountToMl('50ml')).toBe(50)
    expect(amountToMl('22.5 ml')).toBe(22.5)
    expect(amountToMl('About 60ml')).toBe(60)
    expect(amountToMl('15ml (optional)')).toBe(15)
    expect(amountToMl('120ml per mug')).toBe(120)
  })
  it('counts a dash as 0.8ml, a drop as 0.05ml, a barspoon or teaspoon as 5ml', () => {
    expect(amountToMl('2 dashes')).toBeCloseTo(1.6)
    expect(amountToMl('1 dash')).toBeCloseTo(0.8)
    expect(amountToMl('2 to 3 dashes')).toBeCloseTo(2.4)
    expect(amountToMl('6 drops')).toBeCloseTo(0.3)
    expect(amountToMl('1 bar spoon')).toBe(5)
    expect(amountToMl('1 barspoon')).toBe(5)
    expect(amountToMl('1 tsp')).toBe(5)
    expect(amountToMl('1/2 tsp')).toBe(2.5)
  })
  it('counts a rinse as nothing, because it is poured out', () => {
    expect(amountToMl('1 rinse')).toBe(0)
    expect(amountToMl('10ml, for the rinse')).toBe(0)
  })
  it('returns null for anything it cannot read', () => {
    expect(amountToMl('Top up')).toBeNull()
    expect(amountToMl('2 bottles (750ml each)')).toBeNull()
    expect(amountToMl('')).toBeNull()
  })
})

describe('ukUnitsPerServe', () => {
  it('sums ml x ABV / 1000 across the alcoholic ingredients (the Zombie is about 5)', () => {
    const zombie = [
      ing('45ml', 40), ing('45ml', 40), ing('30ml', 40), ing('20ml', 0, 'non-alcoholic'),
      ing('15ml', 11, 'liqueur'), ing('1 tsp', 0, 'non-alcoholic'), ing('1 dash', 44.7), ing('6 drops', 40),
    ]
    expect(ukUnitsPerServe(zombie)).toBeCloseTo(5.01, 1)
  })
  it('takes the line’s own strength over the ingredient’s, for a named bottle such as cask-strength bourbon', () => {
    expect(ukUnitsPerServe([{ ...ing('22.5ml', 40), abvPercent: 60 }, ing('45ml', 28, 'liqueur')])).toBeCloseTo(2.61)
  })
  it('treats a food or other ingredient with no ABV as zero, and ignores its amount', () => {
    expect(ukUnitsPerServe([ing('50ml', 40), ing('1 egg white', null, 'food'), ing('1', null, 'other')])).toBeCloseTo(2)
  })
  it('gives no figure when an alcoholic ingredient has no ABV, or an amount it cannot read', () => {
    expect(ukUnitsPerServe([ing('50ml', 40), ing('25ml', null, 'aromatised-wine')])).toBeNull()
    expect(ukUnitsPerServe([ing('50ml', 40), ing('Top up', 12, 'wine')])).toBeNull()
  })
  it('gives no figure when an ingredient is not linked, or the drink holds no alcohol', () => {
    expect(ukUnitsPerServe([ing('50ml', 40), ing('2 slices', null, null, false)])).toBeNull()
    expect(ukUnitsPerServe([ing('100ml', 0, 'non-alcoholic')])).toBeNull()
    expect(ukUnitsPerServe([])).toBeNull()
  })
})

describe('servingsCount', () => {
  it('reads one serve from a single-drink line, even one that scales up', () => {
    expect(servingsCount('1 cocktail')).toBe(1)
    expect(servingsCount('1 cocktail, scales to the bowl')).toBe(1)
    expect(servingsCount('1 drink, or about 12 cups from the bowl')).toBe(1)
    expect(servingsCount('2 shots, one serve')).toBe(1)
    expect(servingsCount(undefined)).toBe(1)
  })
  it('reads a batch count', () => {
    expect(servingsCount('8 cocktails')).toBe(8)
    expect(servingsCount('About 12 servings')).toBe(12)
    expect(servingsCount('15 as punch')).toBe(15)
  })
  it('gives no count for a range', () => {
    expect(servingsCount('6-8 servings')).toBeNull()
    expect(servingsCount('8 to 10 cocktails')).toBeNull()
  })
})

describe('ukUnitsPerServe for a batch', () => {
  it('divides the batch by its serves, so a 15-serve punch is not 24 units a glass', () => {
    expect(ukUnitsPerServe([ing('700ml', 35)], '15 as punch')).toBeCloseTo(24.5 / 15)
  })
  it('does not divide an amount already given per glass', () => {
    expect(ukUnitsPerServe([ing('1.2 litres', 0, 'non-alcoholic'), ing('50ml per mug', 40)], '8 servings')).toBeCloseTo(2)
  })
  it('gives no figure when the serves are a range, rather than the whole pan', () => {
    expect(ukUnitsPerServe([ing('750ml', 13, 'wine'), ing('150ml', 40)], '6-8 servings')).toBeNull()
  })
})

describe('formatUnitsPerServe', () => {
  it('rounds to one decimal and says per serve', () => {
    expect(formatUnitsPerServe(1.94)).toBe('About 1.9 UK units per serve')
    expect(formatUnitsPerServe(2)).toBe('About 2.0 UK units per serve')
    expect(formatUnitsPerServe(0.96)).toBe('About 1.0 UK unit per serve')
    expect(formatUnitsPerServe(1.65)).toBe('About 1.7 UK units per serve')
    expect(formatUnitsPerServe(0.85)).toBe('About 0.9 UK units per serve')
  })
  it('keeps very weak drinks honest rather than showing 0.0', () => {
    expect(formatUnitsPerServe(0.04)).toBe('Under 0.1 UK units per serve')
  })
})
