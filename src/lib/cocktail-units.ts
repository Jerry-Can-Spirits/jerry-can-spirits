// UK units in one serve of a cocktail, from the recipe's measures and each
// linked ingredient's abvPercent: ml x ABV / 1000, the NHS formula. Small
// measures use fixed conventions: a dash 0.8ml (the glossary's "a little under
// 1ml"), a drop 0.05ml, a barspoon or teaspoon 5ml. A rinse is poured out, so it
// counts as nothing. When any alcoholic ingredient cannot be read, there is no
// figure at all rather than a guess.

export interface UnitsIngredient {
  amount?: string
  ingredientRef?: { abvPercent?: number | null; legalCategory?: string | null }
}

const ZERO_CATEGORIES = new Set(['food', 'other', 'non-alcoholic'])
const NUM = String.raw`(\d+(?:\.\d+)?|\d+\/\d+)`

function num(s: string): number {
  const [a, b] = s.split('/')
  return b ? Number(a) / Number(b) : Number(a)
}

export function amountToMl(amount: string): number | null {
  const s = amount.toLowerCase().replace(/\(optional\)/g, '').trim()
  if (!s) return null
  if (/\brinse\b/.test(s)) return 0
  let m = s.match(new RegExp(`^(?:about )?${NUM}\\s*ml(?: per \\w+)?$`))
  if (m) return num(m[1])
  m = s.match(new RegExp(`^${NUM}(?: to ${NUM})? dash(?:es)?$`))
  if (m) return num(m[2] ?? m[1]) * 0.8
  m = s.match(new RegExp(`^${NUM} drops?$`))
  if (m) return num(m[1]) * 0.05
  m = s.match(new RegExp(`^${NUM} (?:bar ?spoons?|tsp)$`))
  if (m) return num(m[1]) * 5
  return null
}

export function ukUnitsPerServe(ingredients: UnitsIngredient[]): number | null {
  let units = 0
  for (const i of ingredients) {
    const ref = i.ingredientRef
    if (!ref) return null
    const abv = ref.abvPercent ?? (ZERO_CATEGORIES.has(ref.legalCategory ?? '') ? 0 : null)
    if (abv == null) return null
    if (abv === 0) continue
    const ml = amountToMl(i.amount ?? '')
    if (ml == null) return null
    units += (ml * abv) / 1000
  }
  return units > 0 ? units : null
}

export function formatUnitsPerServe(units: number): string {
  if (units < 0.05) return 'Under 0.1 UK units per serve'
  const shown = units.toFixed(1)
  return `About ${shown} UK unit${shown === '1.0' ? '' : 's'} per serve`
}
