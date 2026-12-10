import type { Metadata } from 'next'
import type { PortableTextBlock } from 'next-sanity'
import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { cocktailBySlugQuery, cocktailsSitemapQuery } from '@/sanity/queries'
import BackToTop from '@/components/BackToTop'
import BackToCocktailsLink from '@/components/BackToCocktailsLink'
import StructuredData from '@/components/StructuredData'
import CocktailRecipeDisplay from '@/components/CocktailRecipeDisplay'
import CocktailVideo from '@/components/CocktailVideo'
import { youtubeId, youtubeThumbnail, youtubeEmbedUrl } from '@/lib/youtube'
import { getFacets } from '@/lib/facet-data'
import { facetForBaseSpirit, facetPath, headingFor, isSelfCanonical, NEVER_INDEXED } from '@/lib/cocktail-facets'
import FieldManualPortableText from '@/components/FieldManualPortableText'
import ShareButton from '@/components/ShareButton'
import StarRating from '@/components/StarRating'
import Breadcrumbs from '@/components/Breadcrumbs'
import { notFound } from 'next/navigation'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { sanityOgUrl } from '@/sanity/lib/image'
import { OG_IMAGE_COCKTAIL } from '@/lib/og'
import { ORG_REF, authorRefFor, imageWithCredit } from '@/lib/jsonLd'
import { recipeCuisineField } from '@/lib/recipe-source'
import FAQAccordion, { faqItems } from '@/components/FAQAccordion'
import { faqAnswerText, type SanityFaq } from '@/lib/faq'
import Sources from '@/components/Sources'
import { listableSources, sourceCitations, type Source } from '@/lib/sources'
import ScrollRow from '@/components/ScrollRow'
import BottleStrip from '@/components/BottleStrip'
import HouseSpiritCard from '@/components/HouseSpiritCard'
import { getProduct } from '@/lib/shopify'
import { formatPrice } from '@/lib/format-price'
import { displayProductTitle } from '@/lib/product-title'

const EXPEDITION_HANDLE = 'jerry-can-spirits-expedition-spiced-rum'
import SectionHeading from '@/components/SectionHeading'

// Hourly ISR: the old ratings lookup was an HTTP fetch with an hourly cache,
// which also refreshed the page. The direct KV read below has no cache of its
// own, so the page keeps the same freshness cadence explicitly.
export const revalidate = 3600

// Types for cocktail data
interface CocktailIngredient {
  name: string
  amount: string
  description?: string
  ingredientRef?: {
    _id: string
    name: string
    slug: { current: string }
  }
}

interface CocktailVariant {
  name: string
  description: string
  difficulty: 'novice' | 'wayfinder' | 'trailblazer'
  ingredients: CocktailIngredient[]
  instructions: string[]
  note?: string
}

interface RelatedGuide {
  guide: {
    _id: string
    title: string
    slug: { current: string }
  }
  sectionAnchor?: string
  linkText?: string
}

interface SanityCocktail {
  _id: string
  _createdAt: string
  name: string
  slug: { current: string }
  description: string
  metaTitle?: string
  metaDescription?: string
  difficulty: 'novice' | 'wayfinder' | 'trailblazer'
  ingredients: CocktailIngredient[]
  instructions: string[]
  glassware: {
    _id: string
    name: string
    slug: { current: string }
  }
  garnish: string
  note?: string
  variants?: CocktailVariant[]
  family?: string
  baseSpirit?: string
  servings?: string
  prepTime?: string
  totalTime?: string
  author?: string
  updatedAt?: string
  recipeCuisine?: string
  featuredSpirit?: {
    _id: string
    name: string
    slug: { current: string }
    description?: string
    image?: string
    imageAlt?: string
  }
  tags?: string[]
  featured?: boolean
  image?: string
  imageCredit?: string
  videoUrl?: string
  videoUploadDate?: string
  faqs?: SanityFaq[]
  sources?: (Partial<Source> | null)[]
  relatedGuides?: RelatedGuide[]
  longDescription?: PortableTextBlock[]
  keywords?: string[]
  flavorProfile?: string[]
  relatedCocktails?: {
    _id: string
    name: string
    slug: { current: string }
    description?: string
    difficulty?: string
    image?: string
    imageAlt?: string
  }[]
}

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const cocktails = await client.fetch<{ slug: { current: string } }[]>(cocktailsSitemapQuery)
  return cocktails.map(({ slug }) => ({ slug: slug.current }))
}

export const dynamicParams = true

// Convert heading to URL-friendly slug for anchor links
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Generate metadata for each cocktail
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const cocktail = await client.fetch<SanityCocktail>(cocktailBySlugQuery, { slug })

  if (!cocktail) {
    return {
      title: 'Cocktail Not Found',
    }
  }

  const baseSpirit = cocktail.baseSpirit
    ? cocktail.baseSpirit.replace(/-/g, ' ')
    : 'cocktail'
  const spiritLabel = baseSpirit === 'cocktail' ? 'cocktail' : `${baseSpirit} cocktail`
  const variantNote = cocktail.variants?.length ? ` Includes ${cocktail.variants.length} variations.` : ''
  const fallbackDescription = `${(cocktail.description ?? '').slice(0, 110).trimEnd()}. A ${spiritLabel} recipe with step-by-step instructions from Jerry Can Spirits.${variantNote}`

  const metaTitle = cocktail.metaTitle || `${cocktail.name} Recipe`
  const metaDescription = cocktail.metaDescription || fallbackDescription

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `https://jerrycanspirits.co.uk/field-manual/cocktails/${cocktail.slug.current}/`,
    },
    openGraph: {
      title: `${metaTitle} | Jerry Can Spirits®`,
      description: metaDescription,
      url: `https://jerrycanspirits.co.uk/field-manual/cocktails/${cocktail.slug.current}/`,
      images: cocktail.image ? [sanityOgUrl(cocktail.image) as string] : OG_IMAGE_COCKTAIL,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${metaTitle} | Jerry Can Spirits®`,
      description: metaDescription,
      images: cocktail.image ? [sanityOgUrl(cocktail.image) as string] : OG_IMAGE_COCKTAIL,
    },
  }
}

export default async function CocktailPage({ params }: PageProps) {
  const { slug } = await params
  const cocktail = await client.fetch<SanityCocktail>(cocktailBySlugQuery, { slug })

  if (!cocktail) {
    notFound()
  }

  // Fetch real ratings via the KV binding directly. The previous HTTP call
  // from the Worker to its own production API was slower, failure-prone, and
  // challenged by Cloudflare's bot rules, which silently suppressed every
  // rating. The emit rule is unchanged: only a genuine average with at least
  // one submission, never a seed or default.
  let aggregateRating: Record<string, unknown> | undefined
  try {
    const { env } = getCloudflareContext()
    const kv = (env as { COCKTAIL_RATINGS?: KVNamespace }).COCKTAIL_RATINGS
    const ratingsData = kv
      ? await kv.get<{ count: number; average: number }>(`cocktail:${cocktail.slug.current}`, 'json')
      : null
    if (ratingsData && ratingsData.count >= 1) {
      aggregateRating = {
        "@type": "AggregateRating",
        "ratingValue": ratingsData.average.toString(),
        "ratingCount": ratingsData.count.toString(),
        "bestRating": "5",
        "worstRating": "1"
      }
    }
  } catch {
    // No Cloudflare context during build-time prerender: omit the block.
    // Regeneration inside the Worker has the binding and emits it.
  }

  // Use Sanity prepTime if set, otherwise derive from difficulty
  const prepTimeMap = { novice: 'PT3M', wayfinder: 'PT5M', trailblazer: 'PT10M' }
  const prepTime = cocktail.prepTime || prepTimeMap[cocktail.difficulty] || 'PT5M'
  const recipeYield = cocktail.servings || '1 cocktail'

  // Derive cookingMethod from tags. Frozen and hot describe the serve, so they
  // map to the method that produces it rather than reading as a method.
  const methodFor: Record<string, string> = {
    shaken: 'Shaken',
    stirred: 'Stirred',
    built: 'Built',
    blended: 'Blended',
    frozen: 'Blended',
    hot: 'Heated',
  }
  const cookingMethod = [
    ...new Set(cocktail.tags?.map((tag) => methodFor[tag]).filter(Boolean)),
  ]

  // Build keywords from actual data
  const keywordParts = [
    cocktail.name,
    cocktail.baseSpirit?.includes('rum') ? 'rum cocktail' : null,
    cocktail.family?.replace(/-/g, ' '),
    // "multiple" and "liqueur" are buckets, not terms anyone searches.
    cocktail.baseSpirit && !NEVER_INDEXED.has(cocktail.baseSpirit)
      ? cocktail.baseSpirit.replace(/-/g, ' ')
      : null,
    ...(cocktail.keywords || []),
  ].filter(Boolean)
  const keywords = [...new Set(keywordParts)].join(', ')

  // Format family for recipeCategory (e.g. "old-fashioneds" → "Old Fashioneds")
  const recipeCategory = cocktail.family
    ? cocktail.family.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    : 'Cocktail'

  // The two facet pages this recipe belongs to. 348 cocktail pages linking up
  // to the family and the spirit they sit in is the internal linking the facet
  // pages shipped without: they had no inbound links from anywhere on the site.
  //
  // baseSpirit is mapped through facetForBaseSpirit because the raw value is a
  // sub-type: a white-rum cocktail belongs to the rum facet, and there is no
  // /spirit/white-rum/ page to link to.
  const [styleFacets, spiritFacets] = await Promise.all([getFacets('style'), getFacets('spirit')])
  const spiritFacetValue = cocktail.baseSpirit ? facetForBaseSpirit(cocktail.baseSpirit) : null
  const facetLinks = [
    styleFacets.find((f) => f.value === cocktail.family),
    spiritFacets.find((f) => f.value === spiritFacetValue),
  ].filter((f): f is NonNullable<typeof f> => Boolean(f) && isSelfCanonical(f!))

  // The page's sources for its history and brand claims; the recipe's own
  // authority is recipeSource. Listed after the FAQs and cited in the schema.
  const sources = listableSources(cocktail.sources)

  // Recipe Schema for SEO (Google Rich Snippets)
  const recipeSchema: Record<string, unknown> = {
    ...(sources.length > 0 && { citation: sourceCitations(sources) }),
    "@context": "https://schema.org",
    "@type": "Recipe",
    "name": cocktail.name,
    "description": cocktail.description,
    "image": imageWithCredit(sanityOgUrl(cocktail.image) || "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/images-logo-webp/public", cocktail.imageCredit),
    "recipeCategory": recipeCategory,
    // The cuisine of the place the drink was created, from its sourced
    // history, omitted when the origin is unknown or disputed between
    // countries. It was once "British" on all 376, the Margarita and the
    // Caipirinha included: an optional field left out beats a wrong one.
    ...recipeCuisineField(cocktail.recipeCuisine),
    "keywords": keywords,
    "recipeIngredient": cocktail.ingredients?.map(i => `${i.amount} ${i.name}`) || [],
    "recipeInstructions": cocktail.instructions?.map((instruction, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": `Step ${index + 1}`,
      "text": instruction,
      "url": `https://jerrycanspirits.co.uk/field-manual/cocktails/${slug}/#step-${index + 1}`,
      "image": sanityOgUrl(cocktail.image) || "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/images-logo-webp/public"
    })) || [],
    // Resolved, not hardcoded. Curated classics carry "Jerry Can Spirits" and
    // resolve to the Organization, because claiming authorship of the Bee's
    // Knees would be false. Our own creations name their author, and only a
    // name in TEAM_SLUGS resolves to a Person node; anything else falls back
    // to the Organization, so an unrecognised value can never invent a byline.
    // Hardcoding this meant the visible "Recipe by" line and the structured
    // data disagreed the moment a house recipe was attributed to a person.
    "author": authorRefFor(cocktail.author),
    "publisher": ORG_REF,
    "datePublished": cocktail._createdAt,
    "dateModified": cocktail.updatedAt,
    "prepTime": prepTime,
    // Infusions, overnight chills and an ice cone frozen ahead take longer
    // than the prep; everything else is ready when it is made.
    "totalTime": cocktail.totalTime || prepTime,
    "recipeYield": recipeYield,
    ...(aggregateRating && { aggregateRating }),
    ...(cookingMethod && cookingMethod.length > 0 && { cookingMethod: cookingMethod.join(', ') }),
    // The VideoObject describes the click-to-play embed rendered below the
    // recipe — schema for visible content only. thumbnailUrl and uploadDate
    // are Google's required VideoObject fields; without them the old
    // bare-contentUrl version was ineligible for the rich result it existed
    // to earn. Everything derives from the same videoUrl the embed uses.
    ...(cocktail.videoUrl && youtubeId(cocktail.videoUrl) && {
      video: {
        "@type": "VideoObject",
        "name": `How to make ${cocktail.name}`,
        "description": cocktail.description,
        "contentUrl": cocktail.videoUrl,
        "embedUrl": youtubeEmbedUrl(youtubeId(cocktail.videoUrl)!),
        "thumbnailUrl": youtubeThumbnail(youtubeId(cocktail.videoUrl)!),
        // The Studio field is a date, so it arrives as YYYY-MM-DD. Google reads
        // uploadDate as ISO 8601 and warns without a time zone (seen in the
        // live test on 18 Sep 2026), so a bare date is pinned to midnight UTC.
        ...(cocktail.videoUploadDate && {
          "uploadDate": /^\d{4}-\d{2}-\d{2}$/.test(cocktail.videoUploadDate)
            ? `${cocktail.videoUploadDate}T00:00:00+00:00`
            : cocktail.videoUploadDate,
        }),
      }
    }),
  }

  // FAQPage schema — generated from the same faqs array as the visible FAQ
  // section so the markup can never drift from the page content.
  const faqSchema = cocktail.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: cocktail.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(faq) },
        })),
      }
    : null

  // Five bands, cut by weight rather than by kind: the recipe, the story, how
  // to make it, where to go next, and the rating. The first cut grouped by
  // kind and put the recipe, the video and the whole editorial in one dark
  // band, so most of the page was still a wall of green with two afterthoughts
  // on cream at the bottom (Dan, 25 Sep 2026, on the Singapore Sling), and a
  // cocktail with no spirit link and no questions never got a light band at
  // all. Each band now opens with a heading so it reads as a section, and each
  // optional band is painted only when it has something in it.
  // The bottle at the top of the recipe rather than nine screens down (Audit
  // B, 3 Oct 2026). Fetched only where the recipe calls for spiced rum; on
  // any other spirit a strip would be a substitution claim, and the range
  // rule (3 Oct) says never that. The recipe stands without the strip, so a
  // Shopify failure that outlasts the fetch retries drops it, not the page.
  const bottle =
    cocktail.baseSpirit === 'spiced-rum' ? await getProduct(EXPEDITION_HANDLE).catch(() => null) : null
  const bottleVariant = bottle?.variants?.find((v) => v.availableForSale) ?? bottle?.variants?.[0]
  // Any other rum cocktail gets the range card under the recipe: what the
  // house makes, with no claim about this drink. Not a substitution.
  const isOtherRumCocktail =
    !bottle &&
    ((cocktail.baseSpirit ?? '').endsWith('rum') ||
      (cocktail.ingredients ?? []).some((i) => /\brum\b/i.test(i.name ?? '')))

  const hasStory = Boolean(
    (cocktail.longDescription && cocktail.longDescription.length > 0) ||
      (cocktail.flavorProfile && cocktail.flavorProfile.length > 0),
  )
  const hasMakeIt = Boolean(
    cocktail.videoUrl ||
      cocktail.featuredSpirit ||
      cocktail.baseSpirit === 'spiced-rum' ||
      (cocktail.relatedGuides && cocktail.relatedGuides.length > 0),
  )
  const hasMore = Boolean(
    (cocktail.faqs && cocktail.faqs.length > 0) ||
      sources.length > 0 ||
      (cocktail.relatedCocktails && cocktail.relatedCocktails.length > 0) ||
      facetLinks.length > 0,
  )

  return (
    <>
      <StructuredData data={recipeSchema} />
      {faqSchema && <StructuredData data={faqSchema} id="cocktail-faq-schema" />}
      <main>
       <section className="band-dark pt-20 pb-12">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Breadcrumbs
            items={[
              { label: 'Field Manual', href: '/field-manual' },
              { label: 'Cocktails', href: '/field-manual/cocktails' },
              { label: cocktail.name },
            ]}
          />
        </div>

        {/* Back to Collection Button + Share */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <BackToCocktailsLink
              slug={slug}
              className="inline-flex items-center gap-2 px-6 py-3 bg-jerry-green-800/40 border border-gold-500/20 text-gold-300 rounded-lg hover:bg-jerry-green-800/60 hover:border-gold-400/40 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Browse All Cocktails
            </BackToCocktailsLink>

            <ShareButton
              title={`${cocktail.name} Recipe | Jerry Can Spirits`}
              text={`Check out this ${cocktail.name} recipe from Jerry Can Spirits.`}
              url={`https://jerrycanspirits.co.uk/field-manual/cocktails/${cocktail.slug.current}/`}
              variant="ghost"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {bottle && bottleVariant && (
            <BottleStrip
              variantId={bottleVariant.id}
              productId={bottle.id}
              title={displayProductTitle(bottle.title)}
              price={formatPrice(bottleVariant.price.amount, bottleVariant.price.currencyCode)}
              priceAmount={bottleVariant.price.amount}
              currencyCode={bottleVariant.price.currencyCode}
              href={`/shop/product/${bottle.handle}/`}
              slug={cocktail.slug.current}
            />
          )}
          {/* Recipe Display Component (Client-side for interactivity) */}
          <CocktailRecipeDisplay cocktail={cocktail} />
          {isOtherRumCocktail && <HouseSpiritCard className="mt-8" />}
        </div>
       </section>

       {hasStory && (
       <section className="band-light py-12">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <SectionHeading eyebrow="The story">Behind the {cocktail.name}</SectionHeading>

          {/* Flavour Profile */}
          {cocktail.flavorProfile && cocktail.flavorProfile.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gold-500/20">
              <h3 className="text-xl font-serif font-bold text-gold-300 mb-4">Flavour Profile</h3>
              <div className="flex flex-wrap gap-2">
                {cocktail.flavorProfile.map((note) => (
                  <span
                    key={note}
                    className="px-4 py-2 bg-jerry-green-800/60 border border-gold-500/30 text-parchment-200 rounded-full text-sm font-medium"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Long Description - Rich editorial content from Sanity */}
          {cocktail.longDescription && cocktail.longDescription.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20">
              <FieldManualPortableText value={cocktail.longDescription} />
            </div>
          )}
        </div>
       </section>
       )}

       {hasMakeIt && (
       <section className="band-dark py-12">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <SectionHeading eyebrow="Make it">Make it at home</SectionHeading>

          {/* The video the Recipe schema's VideoObject describes. Click-to-
              play: nothing loads from YouTube until the visitor presses play. */}
          {cocktail.videoUrl && <CocktailVideo url={cocktail.videoUrl} name={cocktail.name} />}

          {/* Featured Spirit — links to ingredient guide when set */}
          {cocktail.featuredSpirit && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gold-500/20">
              <div className="flex items-center gap-4">
                {cocktail.featuredSpirit.image && (
                  <Image
                    src={cocktail.featuredSpirit.image}
                    alt={cocktail.featuredSpirit.imageAlt || cocktail.featuredSpirit.name}
                    width={56}
                    height={56}
                    className="w-14 h-14 object-cover rounded-lg shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-parchment-400 text-xs uppercase tracking-widest mb-0.5">The Spirit</p>
                  <Link
                    href={`/field-manual/ingredients/${cocktail.featuredSpirit.slug.current}/`}
                    className="text-gold-300 font-serif font-bold text-lg hover:text-gold-200 transition-colors"
                  >
                    {cocktail.featuredSpirit.name}
                  </Link>
                  {cocktail.featuredSpirit.description && (
                    <p className="text-parchment-400 text-sm mt-1 line-clamp-2">{cocktail.featuredSpirit.description}</p>
                  )}
                </div>
                <Link
                  href={`/field-manual/ingredients/${cocktail.featuredSpirit.slug.current}/`}
                  className="shrink-0 flex items-center gap-1 text-gold-400 hover:text-gold-300 text-sm font-semibold transition-colors"
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          )}

          {/* Get the Rum CTA - only shown for Spiced Rum cocktails */}
          {cocktail.baseSpirit === 'spiced-rum' && <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gold-500/20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-serif font-bold text-white mb-1">Need the Rum?</h3>
                <p className="text-parchment-300 text-sm">Pick up a bottle of Expedition Spiced Rum to make this cocktail.</p>
              </div>
              <Link
                href="/shop/product/jerry-can-spirits-expedition-spiced-rum/"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-jerry-green-900 px-5 py-2.5 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap"
              >
                <span>Shop Now</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>}

          {/* Related Technique Guides */}
          {cocktail.relatedGuides && cocktail.relatedGuides.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gold-500/20">
              <h3 className="text-xl font-serif font-bold text-gold-300 mb-4">
                Master the Techniques
              </h3>
              <div className="space-y-3">
                {cocktail.relatedGuides.filter(g => g?.guide?.slug?.current).map((item, index) => {
                  const guideUrl = item.sectionAnchor
                    ? `/guides/${item.guide.slug.current}/#${slugify(item.sectionAnchor)}`
                    : `/guides/${item.guide.slug.current}/`
                  const displayText = item.linkText || (item.sectionAnchor ? `Learn: ${item.sectionAnchor}` : item.guide.title)

                  return (
                    <Link
                      key={index}
                      href={guideUrl}
                      className="block p-3 bg-jerry-green-800/30 rounded-lg border border-gold-500/20 hover:bg-jerry-green-800/50 hover:border-gold-400/40 transition-all group"
                    >
                      <div>
                        <span className="text-parchment-300 group-hover:text-gold-300 transition-colors font-semibold">
                          {displayText}
                        </span>
                        {item.sectionAnchor && (
                          <span className="text-parchment-500 text-sm ml-2">
                            in {item.guide.title}
                          </span>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
       </section>
       )}

       {hasMore && (
       <section className="band-light py-12">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <SectionHeading eyebrow="Go further">More to explore</SectionHeading>

          {/* FAQs — single source for the visible Q&As and the FAQPage schema */}
          {cocktail.faqs && cocktail.faqs.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-6">Frequently Asked Questions</h2>
              <FAQAccordion items={faqItems(cocktail.faqs)} />
            </div>
          )}

          {sources.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20">
              <Sources sources={sources} />
            </div>
          )}

          {/* Related Cocktails */}
          {cocktail.relatedCocktails && cocktail.relatedCocktails.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gold-500/20">
              <h3 className="text-xl font-serif font-bold text-gold-300 mb-4">You Might Also Like</h3>
              <ScrollRow
                ariaLabel="Related cocktails"
                cols="md:grid-cols-2"
                items={cocktail.relatedCocktails.filter(r => r?.slug?.current).map((related) => (
                  <Link
                    key={related._id}
                    href={`/field-manual/cocktails/${related.slug.current}/`}
                    className="h-full flex items-start gap-4 p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20 hover:bg-jerry-green-800/50 hover:border-gold-400/40 transition-all group"
                  >
                    {related.image && (
                      <Image
                        src={related.image}
                        alt={related.imageAlt || related.name}
                        width={64}
                        height={64}
                        sizes="64px"
                        className="w-16 h-16 object-cover rounded-lg shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-white group-hover:text-gold-300 transition-colors">{related.name}</p>
                      {related.description && (
                        <p className="text-parchment-400 text-sm mt-1 line-clamp-2">{related.description}</p>
                      )}
                    </div>
                  </Link>
                ))}
              />
            </div>
          )}

          {/* The family and the spirit this recipe sits in. A reader who came
              for one sour is the reader most likely to want the other 84. */}
          {facetLinks.length > 0 && (
            <div className="mt-6 sm:mt-8 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gold-500/20">
              <h3 className="text-xl font-serif font-bold text-gold-300 mb-4">Where this one sits</h3>
              <div className="flex flex-wrap gap-3">
                {facetLinks.map((facet) => (
                  <Link
                    key={`${facet.kind}:${facet.value}`}
                    href={facetPath(facet.kind, facet.value)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-jerry-green-800/30 rounded-lg border border-gold-500/20 text-parchment-300 hover:bg-jerry-green-800/50 hover:border-gold-400/40 hover:text-gold-300 transition-all"
                  >
                    {headingFor(facet)}
                    <span className="text-parchment-400 text-sm">{facet.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Author byline */}
          {(cocktail.author || cocktail.updatedAt) && (
            <p className="mt-4 text-parchment-500 text-sm text-right">
              {cocktail.author && <>Recipe by {cocktail.author}</>}
              {cocktail.author && cocktail.updatedAt && <> · </>}
              {cocktail.updatedAt && (
                <>Updated {new Date(cocktail.updatedAt).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}</>
              )}
            </p>
          )}
        </div>
       </section>
       )}

       <section className="band-dark py-12">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <SectionHeading eyebrow="Rate it">Enjoyed This Recipe?</SectionHeading>

          {/* Rating. The collection link that sat under it was a second CTA,
              and the page already opens with one (content review, 8 Oct 2026). */}
          <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-gold-500/20 text-center">
            <div className="flex justify-center">
              <StarRating slug={cocktail.slug.current} />
            </div>
          </div>
        </div>
       </section>

        {/* Back to Top Button */}
        <BackToTop />
      </main>
    </>
  )
}
