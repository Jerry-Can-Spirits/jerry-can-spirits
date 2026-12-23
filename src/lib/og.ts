/**
 * Open Graph image helpers — every page gets a 1200×630 image backed by an
 * existing Cloudflare Images asset (or a Sanity/Shopify CDN URL on dynamic
 * pages). Sizing is delegated to the source CDN so we ship no static OG file.
 */

const CF_DELIVERY_BASE = 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ'
const CF_OG_TRANSFORM = 'w=1200,h=630,fit=cover,q=85'

type OgImage = {
  url: string
  width: 1200
  height: 630
  alt: string
}

/**
 * Build an OG image array from a Cloudflare Images asset.
 * Accepts a CF image ID, a full imagedelivery.net URL, or any other absolute URL.
 */
export function cfOgImage(idOrUrl: string, alt: string): OgImage[] {
  let url: string
  if (idOrUrl.startsWith('http')) {
    url = idOrUrl
  } else {
    url = `${CF_DELIVERY_BASE}/${idOrUrl}/${CF_OG_TRANSFORM}`
  }
  return [{ url, width: 1200, height: 630, alt }]
}

/** Brand-default OG: homepage hero. Used when no page-specific image exists. */
export const OG_IMAGE: OgImage[] = cfOgImage(
  'shoot-2026-12/c5-old-standard-with-bottle-04',
  'Jerry Can Spirits® Expedition Spiced Rum on a bar counter',
)

/** OG image for cocktail/Field Manual section pages. */
export const OG_IMAGE_COCKTAIL: OgImage[] = cfOgImage(
  'shoot-2026-12/d-old-standard-stirred-and-tumbler-01',
  'Jerry Can Spirits® Field Manual: cocktail recipes',
)

/** OG image for shop/spirits pages without a product hero. */
export const OG_IMAGE_SPIRITS: OgImage[] = cfOgImage(
  'shoot-2026-12/b4-bottle-window-seat-01',
  'Jerry Can Spirits®: Expedition Spiced Rum on a window seat',
)

export const baseOpenGraph = {
  type: 'website' as const,
  locale: 'en_GB',
  siteName: 'Jerry Can Spirits®',
  images: OG_IMAGE,
}
