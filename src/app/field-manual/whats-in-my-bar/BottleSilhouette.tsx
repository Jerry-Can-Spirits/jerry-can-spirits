import { useId } from 'react'
import type { VesselType } from '@/lib/bar/types'

// Outlines on a 40x110 viewBox. Generic shapes only: no bottle here is drawn
// after a brand's.
const PATHS: Record<VesselType, string> = {
  spirit: 'M16,4 h8 v8 h1 v7 q7,4 7,15 v65 q0,7 -7,7 h-10 q-7,0 -7,-7 v-65 q0,-11 7,-15 v-7 h1 z',
  wine: 'M17,3 h6 v46 q9,4 9,18 v36 q0,7 -6,7 h-12 q-6,0 -6,-7 v-36 q0,-14 9,-18 v-46 z',
  liqueur: 'M15,10 h10 v12 q8,3 8,13 v57 q0,7 -7,7 h-12 q-7,0 -7,-7 v-57 q0,-10 8,-13 v-12 z',
  carton: 'M8,30 l12,-14 l12,14 v72 q0,4 -4,4 h-16 q-4,0 -4,-4 z',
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
  carton: 3,
  can: 3,
  dash: 14,
}

// Where the parts of each vessel sit: the body's left and right edges, the top
// of the closure, where the liquid stops, and the label.
const GEOMETRY: Record<
  VesselType,
  { left: number; right: number; top: number; cap: number; fill: number; label: [number, number] }
> = {
  spirit: { left: 9, right: 31, top: 4, cap: 8, fill: 30, label: [52, 30] },
  wine: { left: 8, right: 32, top: 3, cap: 16, fill: 44, label: [72, 24] },
  liqueur: { left: 7, right: 33, top: 10, cap: 7, fill: 32, label: [50, 30] },
  carton: { left: 8, right: 32, top: 16, cap: 0, fill: 16, label: [52, 30] },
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

const first = (slug: string, rules: [RegExp, string][], fallback: string) =>
  rules.find(([pattern]) => pattern.test(slug))?.[1] ?? fallback

// The colour of the liquid, read from the ingredient's slug. A bottle is told
// from its neighbour by what is in it, as on a real backbar.
function lookFor(vessel: VesselType, slug: string): Look {
  switch (vessel) {
    case 'spirit':
      return {
        shell: CLEAR_GLASS,
        liquid: first(
          slug,
          [
            [/dark|black|navy/, '#5a2a0e'],
            [/whisk|bourbon|rye|scotch|spiced|brandy|cognac|aged|gold|anejo|reposado|calvados/, '#b8691c'],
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
            [/dry|white|blanc|lillet/, '#c8c2ad'],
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
    case 'carton':
      return {
        shell: '#e9e3d2',
        cap: '#e9e3d2',
        label: first(
          slug,
          [
            [/orange|passion|mango|peach|apricot/, '#e8891c'],
            [/lime|apple|cucumber|mint/, '#7fb13a'],
            [/lemon|pineapple|banana/, '#e3c530'],
            [/cranberr|pomegranate|tomato|strawberr|raspberr/, '#a61e3a'],
            [/grapefruit/, '#ef8a7a'],
            [/cream|milk|egg|coconut/, '#6f9fc4'],
          ],
          '#7fb13a',
        ),
        band: '#e9e3d2',
      }
    case 'can':
      return {
        shell: '#b9c0c2',
        cap: '#b9c0c2',
        label: first(
          slug,
          [
            [/cola/, '#3a1a12'],
            [/ginger/, '#c58a2a'],
            [/lemonade|lemon/, '#d9c94a'],
            [/tonic|soda|sparkling|water/, '#7db7c9'],
            [/grenadine|cherry|raspberr/, '#a61e3a'],
            [/syrup|honey|agave|maple|orgeat/, '#b8823a'],
          ],
          '#6f7f84',
        ),
        band: '#e9e3d2',
      }
    case 'dash':
      return { shell: '#4a2a12', cap: '#d9b23a', label: CREAM, band: '#4a2a12' }
  }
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
  const g = GEOMETRY[vessel]
  const look = lookFor(vessel, slug)
  const width = g.right - g.left
  const glass = vessel !== 'carton' && vessel !== 'can'
  return (
    <svg
      viewBox="0 0 40 110"
      className={`h-20 w-auto transition duration-200 ${
        lit
          ? 'drop-shadow-[0_0_6px_rgba(255,205,120,0.55)]'
          : 'opacity-80 brightness-75 saturate-75 group-hover:opacity-100 group-hover:brightness-90 group-hover:saturate-100'
      }`}
      style={{ transform: `translateY(${BASELINE[vessel]}px)` }}
      aria-hidden="true"
    >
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
        {vessel === 'carton' && <path d="M8,30 h24" stroke="rgba(0,0,0,0.25)" strokeWidth="0.6" />}
        {vessel === 'can' && (
          <>
            <rect x="0" y="20" width="40" height="3" fill="rgba(255,255,255,0.35)" />
            <rect x="0" y="103" width="40" height="3" fill="rgba(0,0,0,0.25)" />
          </>
        )}
        <rect x={g.left} y="0" width={width} height="110" fill={`url(#${id}r)`} />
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
            <rect x="18" y={g.top + g.cap + 1.5} width="1" height={Math.max(4, g.fill - g.top - g.cap - 8)} rx="0.5" fill="rgba(255,255,255,0.55)" />
          </>
        )}
      </g>
      {/* A dark line for a light ground and a pale one for the dark shelf. */}
      <path d={PATHS[vessel]} fill="none" stroke="rgba(20,30,24,0.4)" strokeWidth="1" />
      <path d={PATHS[vessel]} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.4" />
    </svg>
  )
}
