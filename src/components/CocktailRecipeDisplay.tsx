'use client'

import { useState, ViewTransition } from 'react'
import Image from 'next/image'
import ZoomableImage from '@/components/ZoomableImage'
import Link from 'next/link'
import type { PortableTextBlock } from 'next-sanity'
import { recipeSourceLine } from '@/lib/recipe-source'
import { formatUnitsPerServe, ukUnitsPerServe } from '@/lib/cocktail-units'
import ImageCredit from './ImageCredit'

// Types for cocktail data
interface CocktailIngredient {
  name: string
  amount: string
  description?: string
  abvPercent?: number | null
  ingredientRef?: {
    _id: string
    name: string
    slug: { current: string }
    abvPercent?: number | null
    legalCategory?: string | null
  }
}

// A structured garnish: a linked ingredient and/or a descriptor note. The label
// is the whole garnish phrase ("Lime wheel"); when set it replaces the
// ingredient name as the link text.
interface GarnishItem {
  label?: string
  note?: string
  ingredient?: { _id: string; name: string; slug: string }
}

// Render structured garnishes as "Label note, Label note and Label note", with
// each garnish's label (or ingredient name) linked to its ingredient page and
// notes left plain.
export function renderGarnishes(items: GarnishItem[]) {
  return items.map((item, i) => {
    const separator = i === 0 ? '' : i === items.length - 1 ? ' and ' : ', '
    const text = item.label || item.ingredient?.name
    return (
      <span key={i}>
        {separator}
        {item.ingredient ? (
          <Link
            href={`/field-manual/ingredients/${item.ingredient.slug}/`}
            className="text-gold-300 hover:text-gold-200 underline decoration-dotted underline-offset-2 hover:decoration-solid transition-colors"
          >
            {text}
          </Link>
        ) : (
          text
        )}
        {text && item.note ? ' ' : ''}
        {item.note}
      </span>
    )
  })
}

interface CocktailVariant {
  name: string
  description: string
  difficulty: 'novice' | 'wayfinder' | 'trailblazer'
  ingredients: CocktailIngredient[]
  instructions: string[]
  note?: string
}

interface SanityCocktail {
  _id: string
  name: string
  slug: { current: string }
  description: string
  recipeSource?: {
    authority: 'iba' | 'diffords' | 'pdt' | 'death-and-co' | 'savoy' | 'house'
    note?: string
  }
  houseVariation?: string
  servings?: string
  sourceCheckedAt?: string
  difficulty: 'novice' | 'wayfinder' | 'trailblazer'
  ingredients: CocktailIngredient[]
  instructions: string[]
  glassware: {
    _id: string
    name: string
    slug: { current: string }
  }
  garnish: string
  garnishes?: GarnishItem[]
  note?: string
  variants?: CocktailVariant[]
  category?: string
  tags?: string[]
  featured?: boolean
  image?: string
  imageAlt?: string
  imageCredit?: string
  longDescription?: PortableTextBlock[]
}

const SERVES_OPTIONS = [1, 2, 4, 6, 8, 10]

// Pluralise a single-word ingredient unit (e.g. "dash" → "dashes").
// Only acts on space-separated word units. Volume abbreviations (ml, cl, oz)
// and multi-word phrases ("fresh lime juice") are returned unchanged so we
// don't generate "8 fresh lime juices" from a wrong heuristic.
const UNIT_IRREGULARS: Record<string, string> = {
  dash: 'dashes',
  pinch: 'pinches',
  leaf: 'leaves',
  cherry: 'cherries',
  berry: 'berries',
  raspberry: 'raspberries',
  blueberry: 'blueberries',
  strawberry: 'strawberries',
}
const NON_PLURAL_UNITS = new Set(['ml', 'cl', 'oz', 'tsp', 'tbsp', 'fl', 'g', 'kg', 'l'])

function pluraliseUnit(unit: string, count: number): string {
  if (count <= 1) return unit
  const trimmed = unit.trim()
  if (!trimmed) return unit
  // Multi-word phrases: too risky to auto-pluralise correctly
  if (/\s/.test(trimmed)) return unit
  const lower = trimmed.toLowerCase()
  if (NON_PLURAL_UNITS.has(lower)) return unit
  // Heuristic: anything already ending in 's' is treated as already plural
  if (lower.endsWith('s')) return unit
  if (UNIT_IRREGULARS[lower]) return UNIT_IRREGULARS[lower]
  if (/(x|z|ch|sh)$/.test(lower)) return trimmed + 'es'
  if (/[bcdfghjklmnpqrstvwxz]y$/.test(lower)) return trimmed.slice(0, -1) + 'ies'
  return trimmed + 's'
}

// Scale a structured amount string by a multiplier.
// Handles "45ml", "2 dashes", "1 lime", etc.
// Returns as-is if no leading number is found (e.g. "to taste", "splash").
function scaleAmount(amount: string, multiplier: number): string {
  if (multiplier === 1) return amount
  // Capture: number, optional whitespace between number and unit, rest
  const match = amount.match(/^(\d+(?:\.\d+)?)(\s*)(.*)$/)
  if (!match) return amount
  const scaled = parseFloat(match[1]) * multiplier
  const formatted = Number.isInteger(scaled)
    ? String(scaled)
    : parseFloat(scaled.toFixed(1)).toString()
  // Only pluralise word-units (those separated from the number by whitespace).
  // Volume abbreviations like "45ml" stick to the number and don't take a plural.
  const unit = match[2] ? pluraliseUnit(match[3], scaled) : match[3]
  return `${formatted}${match[2]}${unit}`.trim()
}

// Tag display labels (convert values to readable format)
const tagLabels: Record<string, string> = {
  'high-abv': 'High-ABV',
  'low-abv': 'Low-ABV',
  'sessionable': 'Sessionable',
  'multi-spirit': 'Multi-Spirit',
  'spirit-forward': 'Spirit-Forward',
  'long-drink': 'Long Drink',
  'party': 'Party',
  'brunch': 'Brunch',
  'after-dinner': 'After-Dinner',
  'aperitif': 'Aperitif',
  'digestif': 'Digestif',
  'celebratory': 'Celebratory',
  'late-night': 'Late Night',
  'tiki': 'Tiki',
  'built': 'Built',
  'shaken': 'Shaken',
  'stirred': 'Stirred',
  'batchable': 'Batchable',
  'shot': 'Shot',
  'hot': 'Hot',
  'frozen': 'Frozen',
  'bitter': 'Bitter',
  'caffeinated': 'Caffeinated',
  'classic': 'Classic'
}

interface Props {
  cocktail: SanityCocktail
}

export default function CocktailRecipeDisplay({ cocktail }: Props) {
  const [activeVariant, setActiveVariant] = useState<number>(-1) // -1 for original, 0+ for variants
  const [serves, setServes] = useState(1)
  const units = ukUnitsPerServe(cocktail.ingredients ?? [], cocktail.servings)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'novice': return 'text-green-400'
      case 'wayfinder': return 'text-yellow-400'
      case 'trailblazer': return 'text-red-400'
      default: return 'text-gold-400'
    }
  }

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'novice': return 'Novice'
      case 'wayfinder': return 'Wayfinder'
      case 'trailblazer': return 'Trailblazer'
      default: return difficulty
    }
  }

  const currentRecipe = activeVariant >= 0 && cocktail?.variants
    ? cocktail.variants[activeVariant]
    : cocktail

  const sourceLine = recipeSourceLine(
    cocktail?.recipeSource?.authority,
    cocktail?.recipeSource?.note,
    cocktail?.sourceCheckedAt
  )

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Cocktail Header */}
      <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-amber-100/5 to-amber-200/10 opacity-50"></div>
        <div className="relative z-10">
          {cocktail?.image && (
            <figure className="mb-6">
              <ZoomableImage url={cocktail.image} alt={cocktail.imageAlt} title={cocktail.name} credit={cocktail.imageCredit}>
              {/* The same name as the card on the index, so the picture carries
                  across when a reader opens the drink. */}
              <ViewTransition name={`cocktail-${cocktail.slug.current}`} share="morph" default="none">
              <Image
                src={cocktail.image}
                alt={cocktail.imageAlt || `${cocktail.name} cocktail recipe - Jerry Can Spirits`}
                width={800}
                height={400}
                className="rounded-lg w-full object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
                priority
              />
              </ViewTransition>
              </ZoomableImage>
              <ImageCredit credit={cocktail.imageCredit} />
            </figure>
          )}
          <div className="mb-6">
            {/* Title row with difficulty badge */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
              <div>
                <h1 className="text-4xl font-serif font-bold text-white mb-2">
                  {activeVariant >= 0 ? currentRecipe.name : cocktail?.name}
                </h1>
                {activeVariant >= 0 && (
                  <p className="text-gold-300 text-sm font-semibold">
                    Based on {cocktail?.name}
                  </p>
                )}
              </div>
              <span className={`self-start px-3 py-1 rounded-full border text-sm font-semibold whitespace-nowrap ${getDifficultyColor(cocktail?.difficulty || '')}`}>
                {getDifficultyLabel(cocktail?.difficulty || '')}
              </span>
            </div>

            {cocktail.featured && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/20 border border-gold-500/40 rounded-full mb-4">
                <span className="text-gold-400">★</span>
                <span className="text-gold-300 text-sm font-semibold">Signature Cocktail</span>
              </div>
            )}

            {/* Description - full width on mobile */}
            <p className="text-parchment-300 text-lg leading-relaxed whitespace-pre-line">
              {currentRecipe.description}
            </p>

            {/* Tags - full width on mobile for better spacing */}
            {cocktail.tags && cocktail.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {cocktail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-jerry-green-800/60 border border-gold-500/30 text-parchment-200 rounded-full text-sm"
                  >
                    {tagLabels[tag] || tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Variant Selector */}
          {cocktail?.variants && cocktail.variants.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-serif font-bold text-gold-300 mb-3">Variations</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveVariant(-1)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                    activeVariant === -1
                      ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                      : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                  }`}
                >
                  Classic
                </button>
                {cocktail.variants.map((variant, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveVariant(index)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      activeVariant === index
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                        : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                    }`}
                  >
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recipe Details */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-parchment-300">
                <strong className="text-gold-300">Glassware:</strong>{' '}
                {cocktail?.glassware ? (
                  <Link
                    href={`/field-manual/equipment/${cocktail.glassware.slug.current}/`}
                    className="text-gold-300 hover:text-gold-200 underline decoration-dotted underline-offset-2 hover:decoration-solid transition-colors"
                  >
                    {cocktail.glassware.name}
                  </Link>
                ) : (
                  'Not specified'
                )}
              </p>
              {((cocktail?.garnishes?.length ?? 0) > 0 || cocktail?.garnish) && (
                <p className="text-parchment-300">
                  <strong className="text-gold-300">Garnish:</strong>{' '}
                  {cocktail?.garnishes && cocktail.garnishes.length > 0
                    ? renderGarnishes(cocktail.garnishes)
                    : cocktail?.garnish}
                </p>
              )}
              {units != null && activeVariant === -1 && (
                <>
                  <p className="text-parchment-300">
                    <strong className="text-gold-300">Strength:</strong> {formatUnitsPerServe(units)}
                  </p>
                  <p className="text-parchment-400 text-sm">
                    Worked out from the measures below at each bottle’s usual strength. A free pour or a different bottle will change it.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients */}
      <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-amber-100/5 to-amber-200/10 opacity-50"></div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
            <h2 className="text-2xl font-serif font-bold text-white">Ingredients</h2>
            <div className="flex items-center gap-2">
              <span className="text-parchment-400 text-sm">Serves</span>
              <div className="flex gap-1">
                {SERVES_OPTIONS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setServes(n)}
                    className={`w-8 h-8 rounded text-sm font-semibold transition-colors ${
                      serves === n
                        ? 'bg-gold-500 text-jerry-green-900'
                        : 'bg-jerry-green-800/60 text-parchment-300 hover:bg-jerry-green-800 border border-gold-500/20'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {currentRecipe.ingredients?.map((ingredient, index) => (
              <div key={index} className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20">
                <div className="w-2 h-2 bg-gold-400 rounded-full mt-2 shrink-0"></div>
                <div className="grow">
                  {ingredient.ingredientRef ? (
                    <Link
                      href={`/field-manual/ingredients/${ingredient.ingredientRef.slug.current}/`}
                      className="font-semibold text-gold-300 hover:text-gold-200 underline decoration-dotted underline-offset-2 hover:decoration-solid transition-colors"
                      title={`Learn more about ${ingredient.name}`}
                    >
                      {ingredient.name}
                    </Link>
                  ) : (
                    <span className="font-semibold text-white">{ingredient.name}</span>
                  )}
                  <p className="text-gold-300 font-semibold text-sm">{scaleAmount(ingredient.amount, serves)}</p>
                  {ingredient.description && (
                    <p className="text-parchment-300 text-sm">{ingredient.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-amber-100/5 to-amber-200/10 opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-2xl font-serif font-bold text-white mb-4 sm:mb-6">Instructions</h2>

          <div className="space-y-3 sm:space-y-4">
            {currentRecipe.instructions?.map((instruction, index) => (
              <div key={index} className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gold-400/20 rounded-full flex items-center justify-center shrink-0 mt-0.5 sm:mt-1">
                  <span className="text-gold-400 font-bold text-xs sm:text-sm">{index + 1}</span>
                </div>
                <p className="text-parchment-300 leading-relaxed pt-0.5 sm:pt-1">{instruction}</p>
              </div>
            ))}
          </div>

          {/* Where we depart from the published specification. Shown only for
              a house recipe, and only on the base recipe rather than on a
              variant, which has its own note. States the change and the reason
              and stops there. */}
          {activeVariant < 0 && cocktail?.recipeSource?.authority === 'house' && cocktail?.houseVariation && (
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-jerry-green-800/40 rounded-lg border border-gold-500/20">
              <h3 className="text-gold-300 font-semibold mb-2">Our version</h3>
              <p className="text-parchment-300 leading-relaxed whitespace-pre-line">{cocktail.houseVariation}</p>
            </div>
          )}

          {/* Where the specification came from, and when it was last verified
              against it. Shown only on the base recipe, and only where an
              authority is actually recorded: the line is absent rather than
              apologetic on a page nobody has checked yet. Attribution is the
              honest half of publishing someone else's spec, and the checked
              date is the part a competitor will not bother with. */}
          {activeVariant < 0 && sourceLine && (
            <p className="mt-4 text-parchment-500 text-sm">{sourceLine}</p>
          )}

          {(currentRecipe.note || (activeVariant >= 0 && cocktail?.variants?.[activeVariant]?.note)) && (
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-jerry-green-800/40 rounded-lg border border-gold-500/20">
              <h4 className="text-gold-300 font-semibold mb-2">Expert Tip</h4>
              <p className="text-parchment-300 leading-relaxed whitespace-pre-line">
                {activeVariant >= 0 && cocktail?.variants?.[activeVariant]?.note
                  ? cocktail.variants[activeVariant].note
                  : currentRecipe.note}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
