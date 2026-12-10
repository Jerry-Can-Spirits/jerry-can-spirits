import type { Metadata } from 'next'
import type { PortableTextBlock } from 'next-sanity'
import Link from 'next/link'
import Image from 'next/image'
import ZoomableImage from '@/components/ZoomableImage'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { equipmentBySlugQuery, equipmentSitemapQuery } from '@/sanity/queries'
import { urlFor } from '@/sanity/lib/image'
import BackToTop from '@/components/BackToTop'
import Breadcrumbs from '@/components/Breadcrumbs'
import FieldManualPortableText from '@/components/FieldManualPortableText'
import StructuredData from '@/components/StructuredData'
import RelatedCocktailsList from '@/components/RelatedCocktailsList'
import RelatedGuidesList, { type GuideLink } from '@/components/RelatedGuidesList'
import ReferenceContents from '@/components/ReferenceContents'
import SectionNav, { type SectionNavItem } from '@/components/SectionNav'
import { extractHeadings } from '@/lib/sanity-text'
import { OG_IMAGE_COCKTAIL } from '@/lib/og'
import { ORG_REF, imageWithCredit } from '@/lib/jsonLd'
import ImageCredit from '@/components/ImageCredit'
import FAQAccordion, { faqItems } from '@/components/FAQAccordion'
import { faqAnswerText, type SanityFaq } from '@/lib/faq'
import ScrollRow from '@/components/ScrollRow'
import SectionHeading from '@/components/SectionHeading'
import Sources from '@/components/Sources'
import { listableSources, sourceCitations, type Source } from '@/lib/sources'

// Types for equipment data
interface Equipment {
  _id: string
  _createdAt: string
  name: string
  slug: { current: string }
  category: 'shaking' | 'straining' | 'measuring' | 'glassware' | 'tools' | 'garnish'
  description: string
  usage: string
  essential: boolean
  specifications?: {
    material?: string
    capacity?: string
    details?: string
  }
  tips: string[]
  image?: { asset: { url: string }; alt?: string; credit?: string }
  featured: boolean
  // Enhanced fields
  whatToLookFor?: string[]
  commonMistakes?: string[]
  careInstructions?: string[] | string  // Support both old (string) and new (array) format
  lifespan?: string[] | string  // Support both old (string) and new (array) format
  budgetAlternative?: string
  premiumOption?: string
  ownProduct?: { name?: string; path?: string; note?: string }
  author?: string
  updatedAt?: string
  relatedEquipment?: Array<{
    _id: string
    name: string
    slug: { current: string }
  }>
  relatedIngredients?: Array<{
    _id: string
    name: string
    slug: { current: string }
  }>
  metaTitle?: string
  metaDescription?: string
  longDescription?: PortableTextBlock[]
  history?: string
  professionalTip?: string
  faqs?: SanityFaq[]
  sources?: Partial<Source>[] | null
  relatedGuides?: GuideLink[]
  videoUrl?: string
  relatedCocktails?: Array<{
    _id: string
    name: string
    slug: { current: string }
  }>
}

const categoryConfig = {
  shaking: 'Shaking & Mixing',
  straining: 'Straining',
  measuring: 'Measuring',
  glassware: 'Glassware',
  tools: 'Bar Tools',
  garnish: 'Garnish Tools'
}

// The shop link under the header, only where the shop sells the thing the
// page describes. Every glassware page used to say "Shop rum glasses", the
// sherry glass included, and every tool page "Shop bar accessories" (content
// review, 8 Oct 2026). Anything the shop does not stock gets the Field Manual.
const SHOP_LINKS: Record<string, { href: string; label: string }> = {
  'rum-glass': { href: '/shop/rum-glasses/', label: 'Shop rum glasses' },
  'rocks-glass': { href: '/shop/cocktail-glasses-glassware/', label: 'Shop cocktail glasses' },
  'highball-glass': { href: '/shop/cocktail-glasses-glassware/', label: 'Shop cocktail glasses' },
  'hurricane-glass': { href: '/shop/cocktail-glasses-glassware/', label: 'Shop cocktail glasses' },
  'drinking-jam-jar': { href: '/shop/cocktail-glasses-glassware/', label: 'Shop cocktail glasses' },
  'cobbler-shaker': { href: '/shop/cocktail-shakers/', label: 'Shop cocktail shakers' },
  jigger: { href: '/shop/bar-accessories/', label: 'Shop bar accessories' },
  'bar-blade': { href: '/shop/bar-accessories/', label: 'Shop bar accessories' },
  'hip-flask': { href: '/shop/hip-flasks/', label: 'Shop hip flasks' },
  'spirit-stones': { href: '/shop/ice-chilling/', label: 'Shop ice and chilling' },
}
const FIELD_MANUAL_LINK = { href: '/field-manual/equipment/', label: 'See all bar equipment' }

// Extract YouTube video ID from URL
function getYouTubeVideoId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return (match && match[2].length === 11) ? match[2] : null
}

async function getEquipment(slug: string): Promise<Equipment | null> {
  return await client.fetch(equipmentBySlugQuery, { slug })
}

export async function generateStaticParams() {
  const equipment = await client.fetch<{ slug: { current: string } }[]>(equipmentSitemapQuery)
  return equipment.map(({ slug }) => ({ slug: slug.current }))
}

export const dynamicParams = true

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const equipment = await getEquipment(slug)

  if (!equipment) {
    return {
      title: 'Equipment Not Found',
    }
  }

  return {
    title: equipment.metaTitle || `${equipment.name} Guide`,
    description: equipment.metaDescription || equipment.description?.slice(0, 160),
    alternates: {
      canonical: `https://jerrycanspirits.co.uk/field-manual/equipment/${slug}/`,
    },
    openGraph: {
      title: `${equipment.name} Guide | Jerry Can Spirits®`,
      description: equipment.description,
      url: `https://jerrycanspirits.co.uk/field-manual/equipment/${slug}/`,
      images: equipment.image ? [{ url: urlFor(equipment.image).url() }] : OG_IMAGE_COCKTAIL,
      type: 'article',
    },
  }
}

export default async function EquipmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const equipment = await getEquipment(slug)

  if (!equipment) {
    notFound()
  }

  const videoId = equipment.videoUrl ? getYouTubeVideoId(equipment.videoUrl) : null

  // The sections in the order they appear on the page: the editorial headings
  // on the light band, then Usage, then the questions. Only headings that
  // exist on this page are listed.
  const contents = [
    ...extractHeadings(equipment.longDescription),
    { text: 'Usage', slug: 'usage' },
    ...(equipment.faqs && equipment.faqs.length > 0
      ? [{ text: 'Common Questions', slug: 'common-questions' }]
      : []),
  ]

  // The name with its article, for the band headings. A tool already called
  // "The ..." keeps its own.
  const theName = /^the\b/i.test(equipment.name) ? equipment.name : `the ${equipment.name}`

  // A page with a "We make one" card already has its shop link, to the exact
  // product. A second, category-level link under the header made two calls to
  // action on one page (equipment pass, 10 Oct 2026), so the card wins.
  const hasOwnProduct = Boolean(equipment.ownProduct?.path && equipment.ownProduct?.name)
  const shopLink = hasOwnProduct ? FIELD_MANUAL_LINK : (SHOP_LINKS[equipment.slug.current] ?? FIELD_MANUAL_LINK)

  // The January template lists (what to look for, common mistakes, care,
  // lifespan, history) predate the hand-written body and contradict it in
  // places: the sherry glass tips say a white wine glass will do, its common
  // mistakes say it will not (content review, 8 Oct 2026). Where the body exists
  // the lists are not rendered. The data stays in Sanity.
  const showLegacyLists = !(equipment.longDescription && equipment.longDescription.length > 0)

  const sources = listableSources(equipment.sources)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${equipment.name} | Field Manual`,
    description: equipment.description,
    image: imageWithCredit(equipment.image ? urlFor(equipment.image).url() : undefined, equipment.image?.credit),
    datePublished: equipment._createdAt,
    dateModified: equipment.updatedAt,
    author: ORG_REF,
    publisher: ORG_REF,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://jerrycanspirits.co.uk/field-manual/equipment/${slug}/` },
    ...(sources.length > 0 && { citation: sourceCitations(sources) }),
  }

  // FAQPage schema — generated from the same faqs array as the visible FAQ
  // section below, so the two can never drift apart.
  const faqSchema = equipment.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: equipment.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(faq) },
        })),
      }
    : null

  // Five bands, cut by weight rather than by kind, as on the cocktail page:
  // the hero, what the tool is, how to use it, where to go next, and what to
  // make with it. The first cut put the hero and a two-column stack of ten
  // panels in one dark band, so most of the page was still one dark stretch
  // with a thin light band at the tail. Each band now opens with a heading so
  // it reads as a section, and each optional band is painted only when it has
  // something in it. Usage is a required field, so the band it opens always
  // renders and the two light bands can never touch.
  const hasAbout = Boolean(
    (equipment.longDescription && equipment.longDescription.length > 0) ||
      (equipment.ownProduct?.path && equipment.ownProduct?.name),
  )
  const hasMore = Boolean(
    (equipment.faqs && equipment.faqs.length > 0) ||
      sources.length > 0 ||
      videoId ||
      (equipment.relatedGuides && equipment.relatedGuides.length > 0),
  )

  // The secondary reference, folded. It stays on the page and in the DOM, but
  // behind a question you tap, so the band it sits in reads as the practical
  // answer rather than a wall of panels.
  const referenceItems = [
    // Specifications
    equipment.specifications && (equipment.specifications.material || equipment.specifications.capacity || equipment.specifications.details) && {
      question: 'Specifications',
      answer: (
        <ScrollRow
          ariaLabel="Specifications"
          cols="md:grid-cols-3"
          items={[
            equipment.specifications.material && (
              <div className="h-full p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20">
                <p className="text-gold-400 font-semibold mb-1">Material</p>
                <p className="text-parchment-300 text-sm">{equipment.specifications.material}</p>
              </div>
            ),
            equipment.specifications.capacity && (
              <div className="h-full p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20">
                <p className="text-gold-400 font-semibold mb-1">Capacity</p>
                <p className="text-parchment-300 text-sm">{equipment.specifications.capacity}</p>
              </div>
            ),
            equipment.specifications.details && (
              <div className="h-full p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20">
                <p className="text-gold-400 font-semibold mb-1">Details</p>
                <p className="text-parchment-300 text-sm">{equipment.specifications.details}</p>
              </div>
            ),
          ].filter(Boolean)}
        />
      ),
    },

    // Care & Maintenance
    showLegacyLists && (equipment.careInstructions || equipment.lifespan) && {
      question: 'Care & Maintenance',
      answer: (
        <div className="space-y-4">
          {equipment.careInstructions && (
            <div>
              <h3 className="text-gold-400 font-semibold mb-4">Care Instructions</h3>
              {Array.isArray(equipment.careInstructions) ? (
                <ul className="space-y-4">
                  {equipment.careInstructions.map((instruction, index) => (
                    <li key={index} className="pl-4 border-l-2 border-gold-500/30">
                      <span className="text-parchment-300 leading-relaxed block">{instruction}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-parchment-300 leading-relaxed">{equipment.careInstructions}</p>
              )}
            </div>
          )}
          {equipment.lifespan && (
            <div className="p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20">
              <p className="text-gold-400 font-semibold mb-3">Expected Lifespan</p>
              {Array.isArray(equipment.lifespan) ? (
                <ul className="space-y-2">
                  {equipment.lifespan.map((span, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gold-400 mt-1">•</span>
                      <span className="text-parchment-300">{span}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-parchment-300">{equipment.lifespan}</p>
              )}
            </div>
          )}
        </div>
      ),
    },

    // History
    showLegacyLists && equipment.history && {
      question: 'History & Context',
      answer: <p className="text-parchment-300 leading-relaxed whitespace-pre-line">{equipment.history}</p>,
    },
  ].filter((item): item is Extract<typeof item, { question: string }> => Boolean(item))

  return (
    <main>
      <StructuredData data={articleSchema} />
      {faqSchema && <StructuredData data={faqSchema} id="equipment-faq-schema" />}
      <section className="band-dark pt-20 pb-12">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Breadcrumbs
          items={[
            { label: 'Field Manual', href: '/field-manual' },
            { label: 'Equipment', href: '/field-manual/equipment' },
            { label: equipment.name },
          ]}
        />
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header - full width, above the grid */}
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-jerry-green-800/60 backdrop-blur-sm rounded-full border border-gold-500/30 mb-4">
            <span className="text-gold-300 text-sm font-semibold uppercase tracking-widest">
              {categoryConfig[equipment.category]}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
            {equipment.name}
          </h1>
          <p className="text-xl text-parchment-300 leading-relaxed whitespace-pre-line">
            {equipment.description}
          </p>
          <p className="mt-4">
            <Link href={shopLink.href} className="inline-flex min-h-11 items-center text-gold-300 underline underline-offset-4 hover:text-gold-200">
              {shopLink.label}
            </Link>
          </p>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image */}
          <div className="order-2 lg:order-1 space-y-6">
              {/* Image and badge panel. Half the equipment documents have no
                  image, and the template used to fill the gap with a framed
                  "Image coming soon" placeholder sitting directly beneath the
                  opening paragraph — the copy an answer engine lifts. A text
                  page reads fine without an image, so when there is nothing to
                  put in the panel the panel itself is not rendered: guarding
                  only the image would leave an empty bordered box in its place.
                  The essential badge shares the panel, so it keeps the panel
                  alive on its own. */}
              {(equipment.image || equipment.essential) && (
                <div className="order-1 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-8 border border-gold-500/20">
                  {equipment.image && (
                    <figure>
                      <ZoomableImage url={urlFor(equipment.image).url()} alt={equipment.image?.alt} title={equipment.name} credit={equipment.image.credit}>
                      <div className="relative aspect-4/3 bg-jerry-green-800/20 rounded-lg overflow-hidden">
                        <Image
                          src={urlFor(equipment.image).url()}
                          alt={equipment.image?.alt || equipment.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          priority
                        />
                      </div>
                      </ZoomableImage>
                      <ImageCredit credit={equipment.image.credit} />
                    </figure>
                  )}

                  {equipment.essential && (
                    <div className={`${equipment.image ? 'mt-6 ' : ''}p-4 bg-gold-500/10 border border-gold-500/30 rounded-lg`}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">★</span>
                        <div>
                          <h3 className="text-gold-300 font-semibold">Essential Equipment</h3>
                          <p className="text-parchment-300 text-sm">Recommended for every home bar</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
          </div>

          {/* Right Column - Contents */}
          <div className="order-1 lg:order-2 space-y-6">
              <ReferenceContents items={contents} />
          </div>
        </div>
      </div>
      </section>

      {/* Pinned under the header through every band below, on a phone too,
          which the contents rail in the first band never was. */}
      <SectionNav
        items={[
          hasAbout && { id: 'about', label: 'About' },
          { id: 'using', label: 'Using it' },
          hasMore && { id: 'explore', label: 'More to explore' },
          { id: 'made-with', label: 'Made with' },
        ].filter((i): i is SectionNavItem => Boolean(i))}
      />

      {hasAbout && (
      <section id="about" className="band-light py-12 scroll-mt-36">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The tool">About {theName}</SectionHeading>

          <div className="space-y-8">
            {/* We Make One — editorial card for equipment we sell ourselves */}
            {equipment.ownProduct?.path && equipment.ownProduct?.name && (
              <div className="order-2 lg:order-0 bg-linear-to-br from-gold-500/10 to-gold-600/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/30">
                <h3 className="text-lg font-serif font-bold text-gold-300 mb-2">We Make One</h3>
                {equipment.ownProduct.note && (
                  <p className="text-parchment-300 text-sm leading-relaxed mb-3">{equipment.ownProduct.note}</p>
                )}
                <Link
                  href={equipment.ownProduct.path}
                  className="text-gold-300 hover:text-gold-400 underline decoration-gold-500/40 hover:decoration-gold-400 transition-colors text-sm font-semibold"
                >
                  {equipment.ownProduct.name}
                </Link>
              </div>
            )}

            {/* Long Description - Rich editorial content from Sanity */}
            {equipment.longDescription && equipment.longDescription.length > 0 && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <FieldManualPortableText value={equipment.longDescription} />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      <section id="using" className="band-dark py-12 scroll-mt-36">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Using it">Using {theName}</SectionHeading>

          <div className="space-y-8">
            {/* Usage — the two-line practical answer comes first */}
            <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
              <h2 id="usage" className="text-2xl font-serif font-bold text-gold-300 mb-4 scroll-mt-24">Usage</h2>
              <p className="text-parchment-300 leading-relaxed whitespace-pre-line">{equipment.usage}</p>
            </div>

            {/* Professional Tip */}
            {equipment.professionalTip && (
              <div className="bg-linear-to-br from-gold-500/10 to-gold-600/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/30">
                <h3 className="text-gold-300 font-serif font-bold text-lg mb-2">Pro Tip</h3>
                <p className="text-parchment-300 leading-relaxed whitespace-pre-line">{equipment.professionalTip}</p>
              </div>
            )}

            {/* What to Look For */}
            {showLegacyLists && equipment.whatToLookFor && equipment.whatToLookFor.length > 0 && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4">What to Look For</h2>
                <ul className="space-y-4">
                  {equipment.whatToLookFor.map((item, index) => (
                    <li key={index} className="pl-4 border-l-2 border-gold-500/30">
                      <span className="text-parchment-300 leading-relaxed block">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Common Mistakes */}
            {showLegacyLists && equipment.commonMistakes && equipment.commonMistakes.length > 0 && (
              <div className="bg-linear-to-br from-red-500/10 to-red-600/5 backdrop-blur-sm rounded-xl p-6 border border-red-500/20">
                <h2 className="text-2xl font-serif font-bold text-red-400 mb-4">Common Mistakes to Avoid</h2>
                <ul className="space-y-4">
                  {equipment.commonMistakes.map((mistake, index) => (
                    <li key={index} className="pl-4 border-l-2 border-red-500/40">
                      <span className="text-parchment-300 leading-relaxed block">{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Professional Tips */}
            {equipment.tips && equipment.tips.length > 0 && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4">Professional Tips</h2>
                <ul className="space-y-4">
                  {equipment.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gold-400/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
                      </div>
                      <span className="text-parchment-300 leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Alternatives. On the dark band with the other buying advice:
                its budget tier is picked out in green, which is a dark-ground
                colour. */}
            {(equipment.budgetAlternative || equipment.premiumOption) && (
              <div className="order-12 lg:order-0 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h3 className="text-lg font-serif font-bold text-gold-300 mb-4">Alternatives</h3>
                <div className="space-y-4">
                  {equipment.budgetAlternative && (
                    <div>
                      <p className="text-green-400 font-semibold text-sm mb-1">Budget Alternative</p>
                      <p className="text-parchment-300">{equipment.budgetAlternative}</p>
                    </div>
                  )}
                  {equipment.premiumOption && (
                    <div>
                      <p className="text-gold-400 font-semibold text-sm mb-1">Premium Option</p>
                      <p className="text-parchment-300">{equipment.premiumOption}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Specifications, care and history, folded */}
            {referenceItems.length > 0 && <FAQAccordion items={referenceItems} />}
          </div>
        </div>
      </section>

      {hasMore && (
      <section id="explore" className="band-light py-12 scroll-mt-36">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Go further">More to explore</SectionHeading>

          <div className="space-y-8">
            {/* FAQs — single source for the visible Q&As and the FAQPage schema */}
            {equipment.faqs && equipment.faqs.length > 0 && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h2 id="common-questions" className="text-2xl font-serif font-bold text-gold-300 mb-4 scroll-mt-24">Common Questions</h2>
                <FAQAccordion items={faqItems(equipment.faqs)} />
              </div>
            )}

            <Sources sources={sources} />

            {/* Video Tutorial */}
            {videoId && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20 lg:max-w-4xl">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4 flex items-center gap-3">
                  {/* YouTube brand mark, the same path the footer uses: a mark, not a decoration. */}
                  <svg className="w-6 h-6 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  Video Tutorial
                </h2>
                <div className="relative aspect-video rounded-lg overflow-hidden bg-jerry-green-800/20">
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title={`${equipment.name} Tutorial`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              </div>
            )}

            {/* Related Technique Guides */}
            {equipment.relatedGuides && equipment.relatedGuides.length > 0 && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20 lg:max-w-4xl">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4">Master the Technique</h2>
                <RelatedGuidesList guides={equipment.relatedGuides} />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      <section id="made-with" className="band-dark py-12 scroll-mt-36">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Make something">Made with {theName}</SectionHeading>

          <div className="space-y-8">
            {/* Related Cocktails */}
            {equipment.relatedCocktails && equipment.relatedCocktails.length > 0 && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4">Used In These Cocktails</h2>
                <RelatedCocktailsList cocktails={equipment.relatedCocktails} />
              </div>
            )}

            {/* Related Equipment */}
            {equipment.relatedEquipment && equipment.relatedEquipment.some(e => e?.slug?.current) && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4">Related Equipment</h2>
                <ScrollRow
                  ariaLabel="Related equipment"
                  cols="md:grid-cols-2 lg:grid-cols-3"
                  items={equipment.relatedEquipment.filter(e => e?.slug?.current).map((item) => (
                    <Link
                      key={item._id}
                      href={`/field-manual/equipment/${item.slug.current}/`}
                      className="h-full block p-3 bg-jerry-green-800/30 rounded-lg border border-gold-500/20 hover:bg-jerry-green-800/50 hover:border-gold-400/40 transition-all group"
                    >
                      <span className="text-parchment-300 group-hover:text-gold-300 transition-colors">{item.name}</span>
                    </Link>
                  ))}
                />
              </div>
            )}

            {/* Related Ingredients */}
            {equipment.relatedIngredients && equipment.relatedIngredients.some(i => i?.slug?.current) && (
              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-gold-300 mb-4">Related Ingredients</h2>
                <ScrollRow
                  ariaLabel="Related ingredients"
                  cols="md:grid-cols-2 lg:grid-cols-3"
                  items={equipment.relatedIngredients.filter(i => i?.slug?.current).map((item) => (
                    <Link
                      key={item._id}
                      href={`/field-manual/ingredients/${item.slug.current}/`}
                      className="h-full block p-3 bg-jerry-green-800/30 rounded-lg border border-gold-500/20 hover:bg-jerry-green-800/50 hover:border-gold-400/40 transition-all group"
                    >
                      <span className="text-parchment-300 group-hover:text-gold-300 transition-colors">{item.name}</span>
                    </Link>
                  ))}
                />
              </div>
            )}

            {/* Author byline */}
            {(equipment.author || equipment.updatedAt) && (
              <p className="text-parchment-500 text-sm text-right">
                {equipment.author && <>Guide by {equipment.author}</>}
                {equipment.author && equipment.updatedAt && <> · </>}
                {equipment.updatedAt && (
                  <>Updated {new Date(equipment.updatedAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}</>
                )}
              </p>
            )}

            {/* Back to Equipment */}
            <div className="pt-6">
              <Link
                href="/field-manual/equipment/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500/20 border border-gold-500/40 text-gold-300 rounded-lg hover:bg-gold-500/30 transition-colors font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Equipment Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Top Button */}
      <BackToTop />
    </main>
  )
}
