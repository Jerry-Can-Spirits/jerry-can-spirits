import { useId } from 'react'
import type { VesselType } from '@/lib/bar/types'

type Container = Exclude<VesselType, 'fruit' | 'herb' | 'egg' | 'cup'>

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
  cup: 3,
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
        shell: first(slug, [[/water|saline|peychaud/, CLEAR_GLASS]], '#4a2a12'),
        liquid: first(
          slug,
          [
            [/water|saline/, CLEAR_LIQUID],
            [/tabasco|hot-sauce|peychaud/, '#b5301f'],
          ],
          '#4a2a12',
        ),
        cap: first(
          slug,
          [
            [/tabasco|hot-sauce/, '#b5301f'],
            [/orange/, '#e8891c'],
            [/chocolate|mole/, '#3a2212'],
            [/peychaud/, '#1d1d1b'],
          ],
          '#d9b23a',
        ),
        label: CREAM,
        band: first(slug, [[/orange/, '#e8891c'], [/peychaud/, '#b5301f']], '#4a2a12'),
      }
  }
}

const INK = { stroke: 'rgba(20,30,24,0.45)', strokeWidth: 0.8 }
const LEAF = '#4f9a3a'
const SHINE = 'rgba(255,255,255,0.5)'

// A cluster of berries or grapes: six rounds hung from a stalk.
function Cluster({ colour }: { colour: string }) {
  const rounds: [number, number][] = [
    [11.5, 84],
    [20, 84],
    [28.5, 84],
    [15.7, 91.5],
    [24.3, 91.5],
    [20, 99],
  ]
  return (
    <>
      <path d="M20,80 v-8" stroke="#5a3a1a" strokeWidth="1.4" />
      <ellipse cx="25.5" cy="74" rx="4.5" ry="2.2" transform="rotate(-25 25.5 74)" fill={LEAF} />
      {rounds.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="4.6" fill={colour} {...INK} />
          <circle cx={x - 1.4} cy={y - 1.6} r="1" fill={SHINE} />
        </g>
      ))}
    </>
  )
}

// Fresh produce is drawn as itself, standing on the shelf. Each drawing sits
// on y=106, the line the bottles stand on.
function Fruit({ slug }: { slug: string }) {
  if (/banana/.test(slug)) {
    return (
      <>
        <path d="M6,97 Q19,112 33,82 L35,78 L31.5,77 Q23,97 7,93 Z" fill="#e8c832" {...INK} />
        <path d="M31.5,77 L35,78 L34,80.5 Z" fill="#5a3a1a" />
        <path d="M10,97 Q20,104 29,88" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
      </>
    )
  }
  if (/blackberr|raspberr|grapes/.test(slug)) {
    return <Cluster colour={/raspberr/.test(slug) ? '#c22a4a' : /grapes/.test(slug) ? '#6b3a86' : '#2c1838'} />
  }
  if (/chilli|jalapeno/.test(slug)) {
    const green = /jalapeno/.test(slug)
    return (
      <>
        <path d="M19,71 q-1,-6 3,-8" fill="none" stroke="#3d7a2e" strokeWidth="2" strokeLinecap="round" />
        <path
          d={green ? 'M12,76 C12,69 28,69 28,77 C29,88 28,98 22,106 C16,98 12,88 12,76 Z' : 'M12,75 C12,68 27,68 27,76 C28,88 31,98 28,106 C21,99 13,90 12,75 Z'}
          fill={green ? '#4f8a2e' : '#c4261d'}
          {...INK}
        />
        <path d="M13,74 q7,-4 14,0" fill="none" stroke="#3d7a2e" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M16,78 q0,10 5,18" fill="none" stroke={SHINE} strokeWidth="1.2" strokeLinecap="round" />
      </>
    )
  }
  if (/coconut/.test(slug)) {
    return (
      <>
        <circle cx="20" cy="93" r="13" fill="#6b4423" {...INK} />
        <path d="M9,90 q11,-6 22,0 M8,96 q12,6 24,0" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="0.7" />
        <circle cx="16" cy="88" r="1.5" fill="#2e1c0c" />
        <circle cx="23" cy="87" r="1.5" fill="#2e1c0c" />
        <circle cx="19.5" cy="93" r="1.5" fill="#2e1c0c" />
      </>
    )
  }
  if (/cucumber/.test(slug)) {
    return (
      <>
        <rect x="13.5" y="56" width="13" height="50" rx="6.5" fill="#3f7d2c" {...INK} />
        <path d="M17,62 v38 M20,60 v42 M23,62 v38" stroke="rgba(190,225,150,0.35)" strokeWidth="0.8" />
        <rect x="15.5" y="62" width="1.4" height="26" rx="0.7" fill={SHINE} />
      </>
    )
  }
  if (/ginger/.test(slug)) {
    return (
      <g fill="#c9a468" {...INK}>
        <ellipse cx="11" cy="89" rx="5" ry="7.5" transform="rotate(-22 11 89)" />
        <ellipse cx="28" cy="86" rx="5" ry="8.5" transform="rotate(26 28 86)" />
        <ellipse cx="20" cy="83" rx="4.5" ry="6.5" />
        <ellipse cx="20" cy="97" rx="13" ry="8" />
        <path d="M12,97 q8,3 16,0 M15,101 q5,2 10,0" fill="none" stroke="rgba(90,58,26,0.45)" strokeWidth="0.7" />
      </g>
    )
  }
  if (/mango/.test(slug)) {
    return (
      <>
        <path d="M21,78 q1,-5 4,-6" fill="none" stroke="#5a3a1a" strokeWidth="1.4" />
        <ellipse cx="20" cy="92" rx="11" ry="14" transform="rotate(14 20 92)" fill="#f0a030" {...INK} />
        <ellipse cx="24" cy="86" rx="6" ry="8" transform="rotate(14 24 86)" fill="rgba(214,60,45,0.5)" />
        <ellipse cx="14.5" cy="88" rx="2.2" ry="5" transform="rotate(14 14.5 88)" fill={SHINE} />
      </>
    )
  }
  if (/strawberr/.test(slug)) {
    const seeds: [number, number][] = [
      [15, 87],
      [20, 85],
      [25, 87],
      [17.5, 92],
      [22.5, 92],
      [20, 98],
    ]
    return (
      <>
        <path d="M20,106 C8,97 6,85 12,80.5 C16,78 24,78 28,80.5 C34,85 32,97 20,106 Z" fill="#cf2434" {...INK} />
        {seeds.map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="0.7" ry="1.1" fill="#f3d98a" />
        ))}
        <path d="M11,81 l5,-1 l-2,-5 l6,3 l6,-3 l-2,5 l5,1 l-6,2.5 l-3,-1.5 l-3,1.5 z" fill={LEAF} {...INK} />
      </>
    )
  }
  if (/pineapple/.test(slug)) {
    return (
      <>
        <path d="M20,76 L12,60 L17.5,68 L15,52 L20,64 L25,52 L22.5,68 L28,60 Z" fill="#3f8a34" {...INK} />
        <ellipse cx="20" cy="90" rx="11" ry="16" fill="#d9a520" {...INK} />
        <path
          d="M11,80 l18,18 M9.5,88 l14,14 M15,75.5 l15,15 M29,80 l-18,18 M30.500,88 l-14,14 M25,75.5 l-15,15"
          stroke="rgba(110,70,10,0.45)"
          strokeWidth="0.7"
        />
        <ellipse cx="14" cy="86" rx="1.8" ry="5" fill="rgba(255,255,255,0.3)" />
      </>
    )
  }
  if (/watermelon/.test(slug)) {
    return (
      <>
        <path d="M4,90 a16,16 0 0 0 32,0 z" fill="#3f8a34" {...INK} />
        <path d="M6.500,90 a13.500,13.500 0 0 0 27,0 z" fill="#f2efe0" />
        <path d="M8,90 a12,12 0 0 0 24,0 z" fill="#e23a4c" />
        {[13, 20, 27, 16.5, 23.5].map((x, i) => (
          <ellipse key={x} cx={x} cy={i < 3 ? 93.5 : 98} rx="0.8" ry="1.3" fill="#2a1410" />
        ))}
      </>
    )
  }
  if (/tomato/.test(slug)) {
    return (
      <>
        <circle cx="20" cy="94" r="12" fill="#d0322a" {...INK} />
        <path d="M20,84 l-6,-3 l4,0 l2,-4 l2,4 l4,0 z" fill={LEAF} {...INK} />
        <ellipse cx="14.5" cy="89" rx="2.4" ry="4.2" transform="rotate(25 14.500 89)" fill={SHINE} />
      </>
    )
  }
  const colour = first(slug, PRODUCE, '#e8891c')
  return (
    <>
      <path d="M20,80 q1,-6 5,-8" fill="none" stroke="#5a3a1a" strokeWidth="1.4" />
      <ellipse cx="26.5" cy="73" rx="4.5" ry="2.2" transform="rotate(-25 26.500 73)" fill={LEAF} />
      <circle cx="20" cy="93" r="13" fill={colour} {...INK} />
      <path d="M20,80 a13,13 0 0 1 0,26 a13,13 0 0 0 9,-13 a13,13 0 0 0 -9,-13" fill="rgba(0,0,0,0.18)" />
      <ellipse cx="14.5" cy="87" rx="2.6" ry="4.6" transform="rotate(25 14.500 87)" fill={SHINE} />
    </>
  )
}

function Produce({ vessel, slug }: { vessel: 'fruit' | 'herb' | 'egg' | 'cup'; slug: string }) {
  if (vessel === 'egg') {
    return (
      <>
        <ellipse cx="20" cy="92" rx="10" ry="14" fill="#eadfc8" {...INK} />
        <ellipse cx="16" cy="86" rx="2.4" ry="4.5" fill="rgba(255,255,255,0.55)" />
      </>
    )
  }
  if (vessel === 'cup') {
    // Tea and coffee are made, not bought in a bottle: a cup and saucer.
    return (
      <>
        <path d="M15,74 q-3,-4 0,-8 q3,-4 0,-8 M23,74 q-3,-4 0,-8 q3,-4 0,-8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinecap="round" />
        <ellipse cx="19" cy="104" rx="16" ry="2.6" fill="#e6dcc4" {...INK} />
        <path d="M30,87 q8,0 6,7 q-2,5 -9,4" fill="none" stroke="#efe6d0" strokeWidth="2.4" />
        <path d="M7,83 h24 q0,17 -9,20 h-6 q-9,-3 -9,-20 z" fill="#efe6d0" {...INK} />
        <ellipse cx="19" cy="83" rx="12" ry="2.6" fill={/coffee/.test(slug) ? '#3a2212' : '#a5622a'} {...INK} />
        <path d="M10,87 q1,9 5,13" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" />
      </>
    )
  }
  if (vessel === 'herb') {
    return (
      <g stroke="rgba(20,30,24,0.4)" strokeWidth="0.6">
        <path d="M20,106 C20,90 19,76 20,62" fill="none" stroke="#3d7a2e" strokeWidth="1.6" />
        <ellipse cx="13" cy="92" rx="7" ry="4" transform="rotate(-28 13 92)" fill={LEAF} />
        <ellipse cx="27" cy="86" rx="7" ry="4" transform="rotate(28 27 86)" fill={LEAF} />
        <ellipse cx="13.5" cy="77" rx="6.5" ry="3.8" transform="rotate(-32 13.500 77)" fill="#5cad45" />
        <ellipse cx="26" cy="71" rx="6" ry="3.6" transform="rotate(32 26 71)" fill="#5cad45" />
        <ellipse cx="20" cy="60" rx="4.2" ry="6" fill="#6cbd52" />
      </g>
    )
  }
  return <Fruit slug={slug} />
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

  if (vessel === 'fruit' || vessel === 'herb' || vessel === 'egg' || vessel === 'cup') {
    return (
      <svg viewBox="0 0 40 110" className={`${className} overflow-visible`} style={style} aria-hidden="true">
        {/* Drawn at life size a lime would be a dot beside a bottle, so produce
            is enlarged about the point it stands on. */}
        <g transform="translate(20 106) scale(1.5) translate(-20 -106)">
          <Produce vessel={vessel} slug={slug} />
        </g>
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
