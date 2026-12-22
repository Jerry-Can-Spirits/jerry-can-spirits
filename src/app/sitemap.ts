import { MetadataRoute } from 'next'
import { getProducts, getAllCollections, type ShopifyProduct } from '@/lib/shopify'
import { client } from '@/sanity/lib/client'
import {
  cocktailsSitemapQuery,
  equipmentSitemapQuery,
  ingredientsSitemapQuery,
  guidesSitemapQuery,
  dispatchesSitemapQuery
} from '@/sanity/queries'
import { getD1, getAllBatches } from '@/lib/d1'
import { getFacets } from '@/lib/facet-data'
import { facetPath, isSelfCanonical, pageCount } from '@/lib/cocktail-facets'

// Regenerate the sitemap at most once per hour. force-dynamic produced a
// fresh "lastModified" on every Googlebot fetch, which Google treats as a
// fake freshness signal and discards.
export const revalidate = 3600

// Bump when the static-route layout meaningfully changes (new routes,
// removed routes, etc.). Using a literal keeps the timestamp stable across
// requests instead of changing every hour with revalidate.
const STATIC_LAST_MODIFIED = new Date('2026-05-01')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://jerrycanspirits.co.uk'

  // Fetch all products from Shopify
  let products: ShopifyProduct[] = []
  try {
    products = await getProducts()
  } catch (error) {
    console.error('Error fetching products for sitemap:', error)
  }

  // Generate product URLs from real Shopify updatedAt timestamps
  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/shop/product/${product.handle}/`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : STATIC_LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  // Fetch all cocktails from Sanity
  let cocktails: Array<{ slug: { current: string }; _updatedAt: string }> = []
  try {
    cocktails = await client.fetch(cocktailsSitemapQuery)
  } catch (error) {
    console.error('Error fetching cocktails for sitemap:', error)
  }

  const cocktailUrls: MetadataRoute.Sitemap = cocktails.map((cocktail) => ({
    url: `${baseUrl}/field-manual/cocktails/${cocktail.slug.current}/`,
    lastModified: new Date(cocktail._updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // Fetch all equipment from Sanity
  let equipment: Array<{ slug: { current: string }; _updatedAt: string }> = []
  try {
    equipment = await client.fetch(equipmentSitemapQuery)
  } catch (error) {
    console.error('Error fetching equipment for sitemap:', error)
  }

  const equipmentUrls: MetadataRoute.Sitemap = equipment.map((item) => ({
    url: `${baseUrl}/field-manual/equipment/${item.slug.current}/`,
    lastModified: new Date(item._updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Fetch all ingredients from Sanity
  let ingredients: Array<{ slug: { current: string }; _updatedAt: string }> = []
  try {
    ingredients = await client.fetch(ingredientsSitemapQuery)
  } catch (error) {
    console.error('Error fetching ingredients for sitemap:', error)
  }

  const ingredientUrls: MetadataRoute.Sitemap = ingredients.map((item) => ({
    url: `${baseUrl}/field-manual/ingredients/${item.slug.current}/`,
    lastModified: new Date(item._updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Fetch all guides from Sanity
  let guides: Array<{ slug: { current: string }; _updatedAt: string }> = []
  try {
    guides = await client.fetch(guidesSitemapQuery)
  } catch (error) {
    console.error('Error fetching guides for sitemap:', error)
  }

  let dispatches: Array<{ slug: { current: string }; _updatedAt: string }> = []
  try {
    dispatches = await client.fetch(dispatchesSitemapQuery)
  } catch (error) {
    console.error('Error fetching dispatches for sitemap:', error)
  }

  // The list page joins the sitemap with its first entry, not before.
  const dispatchUrls: MetadataRoute.Sitemap = dispatches.length > 0
    ? [
        {
          url: `${baseUrl}/field-manual/dispatches/`,
          lastModified: new Date(dispatches.reduce((a, d) => (d._updatedAt > a ? d._updatedAt : a), dispatches[0]._updatedAt)),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        },
        ...dispatches.map((item) => ({
          url: `${baseUrl}/field-manual/dispatches/${item.slug.current}/`,
          lastModified: new Date(item._updatedAt),
          changeFrequency: 'yearly' as const,
          priority: 0.6,
        })),
      ]
    : []

  const guideUrls: MetadataRoute.Sitemap = guides.map((item) => ({
    url: `${baseUrl}/guides/${item.slug.current}/`,
    lastModified: new Date(item._updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.9, // High priority for SEO-focused content
  }))

  // Facet pages: cocktails by style and by spirit, plus their later pages.
  //
  // Only the self-canonical ones. A thin facet canonicalises to the hub and the
  // mocktails duplicate canonicalises to non-alcoholic, and listing a URL that
  // disclaims itself is the same fault as /contact/media/kit/ below. Later pages
  // are listed because each is self-canonical and carries recipes page 1 does
  // not, so omitting them would hide real content from the crawl.
  let facetUrls: MetadataRoute.Sitemap = []
  try {
    const [styleFacets, spiritFacets] = await Promise.all([getFacets('style'), getFacets('spirit')])
    facetUrls = [...styleFacets, ...spiritFacets]
      .filter((facet) => isSelfCanonical(facet))
      .flatMap((facet) =>
        Array.from({ length: pageCount(facet.count) }, (_, i) => i + 1).map((page) => ({
          url: `${baseUrl}${facetPath(facet.kind, facet.value, page)}`,
          lastModified: STATIC_LAST_MODIFIED,
          changeFrequency: 'weekly' as const,
          // Below a cocktail (0.7): a facet is a route to recipes rather than
          // the thing being searched for.
          priority: 0.6,
        }))
      )
  } catch (error) {
    console.error('Error building facet URLs for sitemap:', error)
  }

  // Fetch dynamic collection URLs — excludes pages already hardcoded above and redirected slugs.
  // Any collection in this set that is also a static route would appear twice in the sitemap.
  const EXCLUDED_COLLECTIONS = new Set([
    // Bespoke collection pages with their own route files
    'spirits', 'barware', 'clothing',
    // Old slugs that 308 → bar-accessories
    'accessories', 'bar-measuring-tools',
    // SEO category pages hardcoded as static routes above
    'rum-gifts', 'spiced-rum', 'cocktail-making-kits', 'bar-accessories',
    'gifts-for-him', 'gifts-for-her', 'rum-glasses', 'hip-flasks',
    'gifts-under-20', 'gifts-under-50', 'gifts-under-100',
    'ice-chilling', 'cocktail-glasses-glassware', 'cocktail-shakers',
    'new-releases', 'bundles', 'gift-sets', 'gifts-and-experience',
    'christmas-gifts',
  ])
  let dynamicCollectionUrls: MetadataRoute.Sitemap = []
  try {
    const allCollections = await getAllCollections()
    dynamicCollectionUrls = allCollections
      .filter(c => !EXCLUDED_COLLECTIONS.has(c.handle))
      .map(c => ({
        url: `${baseUrl}/shop/${c.handle}/`,
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }))
  } catch (error) {
    console.error('Error fetching collections for sitemap:', error)
  }

  // Fetch all batches from D1.
  //
  // During Cloudflare's `next build` (static prerender) the D1 binding does
  // not point at the production database, so the `batches` table is missing
  // and the query throws. The prerendered sitemap therefore omits batches,
  // and it was assumed the next runtime regeneration (within an hour via
  // `revalidate`) would add them. It did not: the Ahrefs crawl of 14 Sep 2026
  // found /batch/001/ absent a week after the last deploy. So the batches
  // that exist are listed here as well, and the D1 result is merged on top.
  // Add each new batch to this list when it lands.
  const KNOWN_BATCH_IDS = ['001']
  let batchIds: string[] = []
  try {
    const db = await getD1()
    const batches = await getAllBatches(db)
    batchIds = batches.map((batch) => batch.id.replace('batch-', ''))
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    if (!msg.includes('no such table')) {
      console.error('Error fetching batches for sitemap:', error)
    }
  }
  const batchUrls: MetadataRoute.Sitemap = Array.from(new Set([...KNOWN_BATCH_IDS, ...batchIds])).map((id) => ({
    url: `${baseUrl}/batch/${id}/`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Define all static routes with priorities and change frequencies
  // All URLs include trailing slash to match trailingSlash: true config
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    // About pages
    {
      url: `${baseUrl}/about/story/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/team/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about/team/dan-freeman/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/team/rhys-williams/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/team/joshua-sisson/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/team/danny-hughes/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ethos/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Field Manual pages
    {
      url: `${baseUrl}/field-manual/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/field-manual/cocktails/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/field-manual/equipment/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/field-manual/ingredients/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      // Absent until 24 August 2026, and the only indexable page the crawl
      // found missing. It carries 951 internal links, which is more than any
      // other page in the Field Manual, so it was being found despite the
      // sitemap rather than because of it.
      //
      // Priority matches the Field Manual index: it is a tool rather than an
      // article, and the thing a visitor is most likely to come back for.
      url: `${baseUrl}/field-manual/whats-in-my-bar/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Guides pages
    {
      url: `${baseUrl}/guides/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Contact pages
    {
      url: `${baseUrl}/contact/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact/enquiries/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact/media/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    // /contact/media/kit/ is intentionally omitted: it canonicalises to
    // /contact/media/ above, so listing it put a non-canonical URL in the
    // sitemap (Ahrefs flag). The canonical parent covers it.
    {
      url: `${baseUrl}/contact/complaints/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    // Legal & Policy pages
    {
      url: `${baseUrl}/privacy-policy/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/community-guidelines/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookie-policy/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/shipping-returns/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/accessibility/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/armed-forces-covenant/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/corporate-gifts/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Careers page
    {
      url: `${baseUrl}/careers/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    // Security policy
    {
      url: `${baseUrl}/security-policy/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    // FAQ page
    {
      url: `${baseUrl}/faq/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Stockists page
    {
      url: `${baseUrl}/stockists/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/trade/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/trade/apply/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    // HTML sitemap
    {
      url: `${baseUrl}/sitemap/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    // Reviews page
    {
      url: `${baseUrl}/reviews/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Friends & Partners page
    {
      url: `${baseUrl}/friends/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Sustainability & Ingredients pages
    {
      url: `${baseUrl}/sustainability/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/ingredients/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/ingredients/expedition-spiced-rum/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Giving & community pages
    {
      url: `${baseUrl}/giving/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/expedition-log/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/first-pour/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/advance-party/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Batch pages
    {
      url: `${baseUrl}/batch/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Shop pages
    {
      url: `${baseUrl}/shop/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/spirits/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/barware/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shop/clothing/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // SEO category pages
    {
      url: `${baseUrl}/shop/rum-gifts/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/christmas-gifts/`,
      lastModified: new Date('2026-10-27'),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/gifts-under-20/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/gifts-under-50/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/gifts-under-100/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/spiced-rum/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/cocktail-making-kits/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/bar-accessories/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/gifts-for-him/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/gifts-for-her/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/rum-glasses/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/hip-flasks/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/ice-chilling/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shop/cocktail-glasses-glassware/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/cocktail-shakers/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop/new-releases/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shop/bundles/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shop/gift-sets/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    // /shop/gifts-and-experience/ removed: byte-identical duplicate of
    // /shop/gift-sets/, now a 308 to it (kept in EXCLUDED_COLLECTIONS above).
  ]

  return [...routes, ...productUrls, ...cocktailUrls, ...facetUrls, ...equipmentUrls, ...ingredientUrls, ...guideUrls, ...dispatchUrls, ...batchUrls, ...dynamicCollectionUrls]
}
