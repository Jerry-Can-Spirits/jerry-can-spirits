'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import ImageLightbox from './ImageLightbox'

// A picture on a page that opens in the lightbox when pressed. The picture
// itself is passed in as children, so the page keeps its own sizing, priority
// and crop; this adds the button, the cue in the corner and the enlarged view.
export default function ZoomableImage({
  url,
  alt,
  title,
  credit,
  className = 'block w-full',
  children,
}: {
  /** The full image to show enlarged. */
  url: string
  alt?: string | null
  /** What the picture is of, for the button's name and the fallback alt. */
  title: string
  credit?: string | null
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge the picture of ${title}`}
        className={`relative cursor-zoom-in rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${className}`}
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 rounded-full bg-black/55 p-1.5 text-[#f5efe0]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14zm0-10v6m-3-3h6" />
          </svg>
        </span>
      </button>
      <ImageLightbox
        images={[{ url, altText: alt ?? null, credit: credit?.trim() || null }]}
        startIndex={0}
        open={open}
        onClose={() => setOpen(false)}
        productTitle={title}
      />
    </>
  )
}
