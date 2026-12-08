// Posters a venue prints from the trade portal. Each one is words on a ground,
// in two styles: black, and the green contours with gold lettering used on the
// social posts. The page prints at A4 with no margin.

import { CHARITY_STATEMENT_FULL } from '@/lib/charity'

export type PosterStyle = 'black' | 'green'

export const POSTER_STYLES: { value: PosterStyle; label: string }[] = [
  { value: 'black', label: 'Black' },
  { value: 'green', label: 'Green contours' },
]

export interface Poster {
  slug: string
  title: string
  /** The big lines, one per row. */
  headline: string[]
  /** The italic lines under the headline. */
  strap: string[]
  product: string
  details: string[]
  call: string
  /** Small print at the foot: the charity statement and the responsibility line. */
  foot: string[]
}

export const POSTERS: Poster[] = [
  {
    slug: 'ingredients',
    title: 'What Is In It',
    headline: ['Vanilla. Cinnamon. Allspice.', 'Clove. Orange peel. Cassia.', 'Ginger. Agave. Bourbon oak.'],
    strap: ['That’s what’s actually in it.', 'Not flavourings. Ingredients.'],
    product: 'Expedition Spiced',
    details: ['Caribbean soul · British craft · No artificial flavourings', 'Veteran-owned · 5% of profits to Combat Stress'],
    call: 'Ask at the bar',
    foot: [CHARITY_STATEMENT_FULL, 'Please drink responsibly. drinkaware.co.uk'],
  },
]

export function findPoster(slug: string): Poster | undefined {
  return POSTERS.find((p) => p.slug === slug)
}
