'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export const COCKTAIL_RETURN_KEY = 'jcs:cocktail-return'

// What the index remembers when a card is pressed: which card, the index URL
// with its filters, and how many cards were showing.
export interface CocktailReturn {
  slug: string
  card: string
  url: string
  visible: number
  /** Set by this link, so only a deliberate return scrolls the index. */
  armed?: boolean
}

// "Browse All Cocktails" on a cocktail page. For a reader who came from the
// index it goes back to the card they pressed, with their filters, instead of
// the top of an unfiltered list. For anyone else it is a plain link.
export default function BackToCocktailsLink({
  slug,
  className,
  children,
}: {
  slug: string
  className?: string
  children: ReactNode
}) {
  const router = useRouter()
  return (
    <Link
      href="/field-manual/cocktails/"
      className={className}
      onClick={(event) => {
        try {
          const saved = JSON.parse(sessionStorage.getItem(COCKTAIL_RETURN_KEY) ?? 'null') as CocktailReturn | null
          if (!saved || saved.slug !== slug || !saved.url.startsWith('/field-manual/cocktails/')) return
          sessionStorage.setItem(COCKTAIL_RETURN_KEY, JSON.stringify({ ...saved, armed: true }))
          event.preventDefault()
          router.push(saved.url, { scroll: false })
        } catch {
          // Storage blocked or malformed: the plain link still works.
        }
      }}
    >
      {children}
    </Link>
  )
}
