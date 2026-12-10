import { useId } from 'react'
import type { VesselType } from '@/lib/bar/types'

type Container = Exclude<VesselType, 'fruit' | 'herb' | 'egg'>

// Outlines on a 40x110 viewBox. Generic shapes only: no bottle here is drawn
// after a brand's.
const PATHS: Record<Container, string> = {
  spirit: 'M16,4 h8 v8 h1 v7 q7,4 7,15 v65 q0,7 -7,7 h-10 q-7,0 -7,-7 v-65 q0,-11 7,-15 v-7 h1 z',
  wine: 'M17,3 h6 v46 q9,4 9,18 v36 q0,7 -6,7 h-12 q-6,0 -6,-7 v-36 q0,-14 9,-18 v-46 z',
  liqueur: 'M15,10 h10 v12 q8,3 8,13 v57 q0,7 -7,7 h-12 q-7,0 -7,-7 v-57 q0,-10 8,-13 v-12 z',
  mixer: 'M16,34 h8 v4 h-1 v9 q8,5 8,16 v37 q0,6 -6,6 h-10 q-6,0 -6,-6 v-37 q0,-11 8,-16 v-9 h-1 z',
  syrup: 'M18,22 h4 v8 h2 v8 q6,3 6,11 v51 q0,6 -6,6 h-8 q-6,0 -6,-6 v-51 q0,-8 6,-11 v-8 h2 z',
  jar: 'M10,58 h20 v6 h-1 q3,2 3,7 v29 q0,6 -6,6 h-12 q-6,0 -6,-6 v-29 q0,-5 3,-7 h-1 z',
  carton: 'M11,18 h18 v6 l3,12 v68 q0,2 -2,2 h-20 q-2,0 -2,-2 v-68 l3,-12 z',
  can: 'M11,20 h18 q3,0 3,5 v76 q0,5 -5,5 h-14 q-5,0 -5,-5 v-76 q0,-5 3,-5 z',
  dash: 'M17,6 h6 v10 q6,2 6,10 v58 q0,6 -6,6 h-6 q-6,0 -6,-6 v-58 q0,-8 6,-10 z',
}

// Each outline bottoms out at a different y in the 0-110 viewBox, so without
// a nudge the shorter-drawn vessels float above the shelf line. These offsets
// (in rendered px, for the h-20 render) drop each vessel's base onto the plank.
const BASELINE: Record<VesselType, number> = {
  spirit: 3,
  wine: 0,
  liqueur: 8,
  mixer: 3,
  syrup: 3,
  jar: 3,
  carton: 3,
  can: 3,
  dash: 14,
  fruit: 3,
  herb: 3,
  egg: 3,
}

// Where the parts of each vessel sit: the body's left and right edges, the top
// of the closure, where the liquid stops, and the label.
const GEOMETRY: Record<
  Container,
  { left: number; right: number; top: number; cap: number; fill: number; label: [number, number] }
> = {
  spirit: { left: 9, right: 31, top: 4, cap: 8, fill: 30, label: [52, 30] },
  wine: { left: 8, right: 32, top: 3, cap: 16, fill: 44, label: [72, 24] },
  liqueur: { left: 7, right: 33, top: 10, cap: 7, fill: 32, label: [50, 30] },
  mixer: { left: 9, right: 31, top: 34, cap: 4, fill: 50, label: [70, 22] },
  syrup: { left: 10, right: 30, top: 22, cap: 8, fill: 44, label: [62, 28] },
  jar: { left: 8, right: 32, top: 58, cap: 6, fill: 68, label: [80, 16] },
  carton: { left: 8, right: 32, top: 18, cap: 0, fill: 18, label: [56, 50] },
  can: { left: 8, right: 32, top: 20, cap: 0, fill: 20, label: [40, 44] },
  dash: { left: 11, right: 29, top: 6, cap: 7, fill: 24, label: [40, 34] },
}

interface Look {
  /** The glass, carton board or can metal. */
  shell: string
  /** What shows through the glass. Absent where the vessel is opaque. */
  liquid?: string
  cap: string
  label: string
  /** The printed stripe across the label. */
  band: string
}

const CREAM = '#efe6d0'
const CLEAR_GLASS = 'rgba(170,205,195,0.32)'
const CLEAR_LIQUID = 'rgba(196,226,218,0.5)'
const AMBER = '#b8691c'
const RED = '#a61e3a'

const first = (slug: string, rules: [RegExp, string][], fallback: string) =>
  rules.find(([pattern]) => pattern.test(slug))?.[1] ?? fallback

// The colour of fruit, juice, syrup and preserve alike, read from the slug.
const PRODUCE: [RegExp, string][] = [
  [/blackberr|grape(?!fruit)|passion/, '#5b2a6b'],
  [/cranberr|pomegranate|tomato|strawberr|raspberr|cherry|chilli|grenadine|rose|watermelon/, RED],
  [/grapefruit|blood-orange|peach/, '#ef8a6a'],
  [/orange|mango|apricot|marmalade/, '#e8891c'],
  [/lemon|pineapple|banana|butter$/, '#e3c530'],
  [/lime|apple|cucumber|jalapeno|mint|basil|coriander|cane|elderflower/, '#7fb13a'],
  [/coconut|ginger|coffee|chocolate|tea$/, '#7a4a22'],
]

// What is in the vessel decides how it is drawn. A bottle is told from its
// neighbour by its contents, as on a real backbar.
function lookFor(vessel: Container, slug: string): Look {
  switch (vessel) {
    case 'spirit':
      return {
        shell: CLEAR_GLASS,
        liquid: first(
          slug,
          [
            [/dark|black|navy/, '#5a2a0e'],
            [/whisk|bourbon|rye|scotch|spiced|brandy|cognac|aged|gold|anejo|reposado|calvados/, AMBER],
          ],
          CLEAR_LIQUID,
        ),
        cap: '#1d1d1b',
        label: CREAM,
        band: '#1d1d1b',
      }
    case 'wine':
      return {
        shell: first(slug, [[/sherry|port|madeira/, '#3a2413']], '#1d3a29'),
        cap: first(
          slug,
          [
            [/champagne|prosecco|sparkling|cava/, '#c9a227'],
            [/dry|white|blanc|bianco|lillet|fino|manzanilla/, '#c8c2ad'],
          ],
          '#6b1d2a',
        ),
        label: CREAM,
        band: '#6b1d2a',
      }
    case 'liqueur':
      return {
        shell: CLEAR_GLASS,
        liquid: first(
          slug,
          [
            [/blue/, '#1f6fb5'],
            [/cassis|chambord|sloe|cherry|raspberry|campari|aperol/, '#8a1f33'],
            [/midori|melon|chartreuse|menthe|absinthe/, '#5c9e31'],
            [/coffee|cacao|chocolate/, '#2b1608'],
            [/cream|advocaat/, '#d8c3a0'],
            [/triple|curacao|schnapps|maraschino|elderflower/, CLEAR_LIQUID],
          ],
          '#c27a1a',
        ),
        cap: '#8a6a1f',
        label: CREAM,
        band: '#8a6a1f',
      }
    case 'mixer': {
      const beer = /stout|lager|cider/.test(slug)
      return {
        shell: beer ? 'rgba(90,50,20,0.75)' : CLEAR_GLASS,
        liquid: first(
          slug,
          [
            [/cola|stout/, '#2a120b'],
            [/ginger-beer/, '#d9cfa8'],
            [/ginger-ale|lager|cider/, '#d6a83a'],
            [/lemonade|lemon/, '#e6e3b4'],
            [/blood-orange|grapefruit|raspberry/, '#ef8a6a'],
          ],
          CLEAR_LIQUID,
        ),
        cap: '#c9c9c4',
        label: CREAM,
        band: first(slug, [[/cola/, RED], [/ginger/, '#c58a2a'], [/tonic|soda|water/, '#4f8fa8']], '#1d1d1b'),
      }
    }
    case 'syrup':
      return {
        shell: CLEAR_GLASS,
        liquid: first(
          slug,
          [
            [/butterfly/, '#3b4fa8'],
            [/chocolate/, '#2b1608'],
            [/orgeat|gardenia|donns/, '#e4d8be'],
            [/^(simple|cane|rich)-syrup$|^syrup$|gum/, CLEAR_LIQUID],
            ...PRODUCE,
          ],
          AMBER,
        ),
        cap: '#b9c0c2',
        label: CREAM,
        band: '#1d1d1b',
      }
    case 'jar':
      return {
        shell: CLEAR_GLASS,
        liquid: first(
          slug,
          [
            [/brown|demerara|honey/, '#b9812f'],
            [/sugar|salt|ice-cream|sorbet/, '#f3f0e8'],
            [/brine/, '#a9b56a'],
            ...PRODUCE,
          ],
          AMBER,
        ),
        cap: '#b08a2e',
        label: CREAM,
        band: '#1d1d1b',
      }
    case 'carton':
      return {
        shell: '#f1ecdf',
        cap: '#f1ecdf',
        label: first(slug, [[/milk|cream/, '#5d8fbd'], ...PRODUCE], '#7fb13a'),
        band: '#f1ecdf',
      }
    case 'can':
      return { shell: '#b9c0c2', cap: '#b9c0c2', label: '#2f4f7a', band: '#e9e3d2' }
    case 'dash':
      return {
        shell: first(slug, [[/water|saline/, CLEAR_GLASS]], '#4a2a12'),
        liquid: first(slug, [[/water|saline/, CLEAR_LIQUID], [/tabasco|hot-sauce/, '#b5301f']], '#4a2a12'),
        cap: first(slug, [[/tabasco|hot-sauce/, '#b5301f']], '#d9b23a'),
        label: CREAM,
        band: '#4a2a12',
      }
  }
}

// Fresh produce is drawn as itself, standing on the shelf.
function Produce({ vessel, slug }: { vessel: 'fruit' | 'herb' | 'egg'; slug: string }) {
  if (vessel === 'egg') {
    return (
      <>
        <ellipse cx="20" cy="92" rx="10" ry="14" fill="#eadfc8" stroke="rgba(20,30,24,0.4)" strokeWidth="0.8" />
        <ellipse cx="16" cy="86" rx="2.4" ry="4.5" fill="rgba(255,255,255,0.55)" />
      </>
    )
  }
  if (vessel === 'herb') {
    const leaf = '#4f9a3a'
    return (
      <g stroke="rgba(20,30,24,0.4)" strokeWidth="0.6">
        <path d="M20,106 C20,90 19,76 20,62" fill="none" stroke="#3d7a2e" strokeWidth="1.6" />
        <ellipse cx="13" cy="92" rx="7" ry="4" transform="rotate(-28 13 92)" fill={leaf} />
        <ellipse cx="27" cy="86" rx="7" ry="4" transform="rotate(28 27 86)" fill={leaf} />
        <ellipse cx="13.5" cy="77" rx="6.5" ry="3.8" transform="rotate(-32 13.5 77)" fill="#5cad45" />
        <ellipse cx="26" cy="71" rx="6" ry="3.6" transform="rotate(32 26 71)" fill="#5cad45" />
        <ellipse cx="20" cy="60" rx="4.2" ry="6" fill="#6cbd52" />
      </g>
    )
  }
  const colour = first(slug, PRODUCE, '#e8891c')
  return (
    <>
      <path d="M20,80 q1,-6 5,-8" fill="none" stroke="#5a3a1a" strokeWidth="1.4" />
      <ellipse cx="26.5" cy="73" rx="4.5" ry="2.2" transform="rotate(-25 26.5 73)" fill="#4f9a3a" />
      <circle cx="20" cy="93" r="13" fill={colour} stroke="rgba(20,30,24,0.4)" strokeWidth="0.8" />
      <path d="M20,80 a13,13 0 0 1 0,26 a13,13 0 0 0 9,-13 a13,13 0 0 0 -9,-13" fill="rgba(0,0,0,0.18)" />
      <ellipse cx="14.5" cy="87" rx="2.6" ry="4.6" transform="rotate(25 14.5 87)" fill="rgba(255,255,255,0.5)" />
    </>
  )
}

export default function BottleSilhouette({
  vessel,
  lit,
  slug = '',
}: {
  vessel: VesselType
  lit: boolean
  slug?: string
}) {
  const id = useId()
  const className = `h-20 w-auto transition duration-200 ${
    lit
      ? 'drop-shadow-[0_0_6px_rgba(255,205,120,0.55)]'
      : 'opacity-80 brightness-75 saturate-75 group-hover:opacity-100 group-hover:brightness-90 group-hover:saturate-100'
  }`
  const style = { transform: `translateY(${BASELINE[vessel]}px)` }

  if (vessel === 'fruit' || vessel === 'herb' || vessel === 'egg') {
    return (
      <svg viewBox="0 0 40 110" className={className} style={style} aria-hidden="true">
        <Produce vessel={vessel} slug={slug} />
      </svg>
    )
  }

  const g = GEOMETRY[vessel]
  const look = lookFor(vessel, slug)
  const width = g.right - g.left
  const glass = vessel !== 'carton' && vessel !== 'can'
  return (
    <svg viewBox="0 0 40 110" className={className} style={style} aria-hidden="true">
      <defs>
        <clipPath id={`${id}c`}>
          <path d={PATHS[vessel]} />
        </clipPath>
        {/* A round bottle is darkest at its edges and brightest left of centre. */}
        <linearGradient id={`${id}r`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.5" />
          <stop offset="0.22" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.6" stopColor="#000" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}h`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x="0" y="0" width="40" height="110" fill={look.shell} />
        {look.liquid && (
          <>
            <rect x="0" y={g.fill} width="40" height={110 - g.fill} fill={look.liquid} />
            <rect x="0" y={g.fill} width="40" height="0.7" fill="rgba(255,255,255,0.35)" />
          </>
        )}
        <rect x={g.left} y={g.label[0]} width={width} height={g.label[1]} fill={look.label} />
        <rect x={g.left} y={g.label[0] + g.label[1] * 0.62} width={width} height="2.2" fill={look.band} />
        {g.cap > 0 && <rect x="0" y={g.top} width="40" height={g.cap} fill={look.cap} />}
        {vessel === 'carton' ? (
          <>
            {/* A gable-top carton: the sealed fin, the fold of the roof, a
                round window of fruit on the front, and the darker side face. */}
            <rect x="0" y="23.4" width="40" height="0.8" fill="rgba(0,0,0,0.22)" />
            <path d="M8,36 h24" stroke="rgba(0,0,0,0.2)" strokeWidth="0.7" />
            <path d="M14,24 l-3,12 M26,24 l3,12" stroke="rgba(0,0,0,0.12)" strokeWidth="0.6" fill="none" />
            <circle cx="18" cy="46" r="5" fill={look.label} />
            <rect x="26" y="24" width="6" height="86" fill="rgba(0,0,0,0.14)" />
            <rect x="8" y="24" width="1.2" height="86" fill="rgba(255,255,255,0.4)" />
          </>
        ) : (
          <rect x={g.left} y="0" width={width} height="110" fill={`url(#${id}r)`} />
        )}
        {vessel === 'can' && (
          <>
            <rect x="0" y="20" width="40" height="3" fill="rgba(255,255,255,0.35)" />
            <rect x="0" y="103" width="40" height="3" fill="rgba(0,0,0,0.25)" />
          </>
        )}
        {glass && (
          <>
            {/* The specular highlight: one hard, narrow streak down the
                shoulder, and a short one on the neck above it. */}
            <rect
              x={g.left + width * 0.16}
              y={g.fill + 8}
              width="1.5"
              height={(110 - g.fill) * 0.62}
              rx="0.75"
              fill={`url(#${id}h)`}
            />
            {/* Light caught by the far edge, and by the thick glass of the base. */}
            <rect x={g.right - 1.6} y={g.fill + 10} width="0.6" height={(110 - g.fill) * 0.7} fill="rgba(255,255,255,0.3)" />
            <rect x="0" y="106" width="40" height="4" fill="rgba(255,255,255,0.12)" />
            {vessel !== 'jar' && (
              <rect x="18" y={g.top + g.cap + 1.5} width="1" height={Math.max(4, g.fill - g.top - g.cap - 8)} rx="0.5" fill="rgba(255,255,255,0.55)" />
            )}
          </>
        )}
      </g>
      {/* A dark line for a light ground and a pale one for the dark shelf. */}
      <path d={PATHS[vessel]} fill="none" stroke="rgba(20,30,24,0.4)" strokeWidth="1" />
      <path d={PATHS[vessel]} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.4" />
    </svg>
  )
}
