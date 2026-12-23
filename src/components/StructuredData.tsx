import { safeJsonLd, ORG_ID, ORG_REF, WEBSITE_ID, personId, personRef, authorRefFor } from '@/lib/jsonLd'

interface StructuredDataProps {
  data: Record<string, unknown> | Record<string, unknown>[]
  id?: string
}

// A plain <script> tag, NOT next/script: next/script injects after hydration,
// which left every schema routed through this component (Recipe, Product,
// Article, Organization, WebSite, FAQPage) absent from the server HTML. AI
// crawlers do not execute JavaScript, so they saw none of it; Google only saw
// it on the deferred render pass. A plain tag is server-rendered into the raw
// response, which is the documented safe delivery for JSON-LD.
export default function StructuredData({ data, id = 'structured-data' }: StructuredDataProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: safeJsonLd(data),
      }}
    />
  )
}

// Organization Schema for the business
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    // Stable node identity so other schemas (hub ItemLists now, everything
    // else when the item-4 entity graph lands) reference this one node by
    // @id instead of inlining anonymous Organization copies.
    '@id': ORG_ID,
    name: 'Jerry Can Spirits',
    legalName: 'Jerry Can Spirits Ltd',
    url: 'https://jerrycanspirits.co.uk',
    logo: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/images-logo-webp/public',
    description: 'Veteran-owned British craft spirits with authentic military heritage. Founded by Royal Corps of Signals veterans. Engineered for reliability, designed for adventure.',
    email: 'hello@jerrycanspirits.co.uk',
    foundingDate: '2025',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '167-169 Great Portland Street',
      addressLocality: 'London',
      addressRegion: 'Greater London',
      postalCode: 'W1W 5PF',
      addressCountry: 'GB',
    },
    sameAs: [
      'https://www.facebook.com/jerrycanspirits',
      'https://www.instagram.com/jerrycanspirits',
    ],
    // Carried over from the home page's duplicate Organization node when that
    // was removed, so consolidating the graph loses nothing.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      telephone: '+44 7521 220541',
      email: 'hello@jerrycanspirits.co.uk',
    },
    // References, not copies: the full Person definitions are emitted once by
    // FounderSchemas below. `founder` is the current schema.org property;
    // `founders` is its superseded alias, so only `founder` is emitted.
    founder: FOUNDERS.map((f) => personRef(f.slug)),
    knowsAbout: ['Premium Rum', 'British Spirits', 'Military Heritage', 'Veteran-Owned Business'],
    // The same precise medal wording as ProductAwards' schemaText: the Silver
    // is the Rum & Cola serve, never the spirit. One string each, categories
    // named, so a machine can never paraphrase us into an overclaim.
    award: [
      'IWSC 2026 Silver Medal - Expedition Spiced Rum and Cola',
      'IWSC 2026 Bronze Medal - Expedition Spiced Rum',
      'Armed Forces Covenant Signatory',
      'Employer Recognition Scheme Bronze Award 2025',
    ],
  }

  return <StructuredData data={schema} id="organization-schema" />
}

// The founders, defined once site-wide. Every other reference to them is an
// @id pointer. Sanity `person` documents are the editorial source for bios and
// sameAs; until those are populated the canonical facts live here, matching
// what the team pages already state.
const FOUNDERS = [
  {
    slug: 'dan-freeman',
    name: 'Dan Freeman',
    jobTitle: 'Founder & Director',
  },
  {
    slug: 'rhys-williams',
    name: 'Rhys Williams',
    jobTitle: 'Co-Founder & Strategic Advisor',
  },
] as const

export function FounderSchemas() {
  const schema = FOUNDERS.map((f) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(f.slug),
    name: f.name,
    jobTitle: f.jobTitle,
    url: `https://jerrycanspirits.co.uk/about/team/${f.slug}/`,
    worksFor: ORG_REF,
    // A genuinely different organisation, so this one stays a real object
    // rather than an @id reference into our own graph.
    alumniOf: { '@type': 'Organization', name: 'Royal Corps of Signals, British Army' },
  }))

  return <StructuredData data={schema} id="founder-schema" />
}

// Website Schema. No SearchAction: Google retired the sitelinks search box
// (its only consumer) in 2024, and the action's target (/search) is disallowed
// in robots.txt — advertising a search endpoint crawlers are told not to fetch
// was self-contradictory.
export function WebsiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Jerry Can Spirits',
    url: 'https://jerrycanspirits.co.uk',
    publisher: ORG_REF,
  }

  return <StructuredData data={schema} id="website-schema" />
}

// Article Schema for educational content and guides
interface ArticleSchemaProps {
  title: string
  description: string
  url: string
  publishedAt: string
  updatedAt?: string
  author?: string
  imageUrl?: string
  wordCount?: number
}

export function ArticleSchema({
  title,
  description,
  url,
  publishedAt,
  updatedAt,
  author,
  imageUrl,
  wordCount
}: ArticleSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    url: url,
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    // A named author resolves to that Person's node; anything else is the
    // Organization. Editorial written by a founder carries their credentials;
    // curated reference material is correctly attributed to the company.
    author: authorRefFor(author),
    publisher: ORG_REF,
    ...(imageUrl && {
      image: {
        '@type': 'ImageObject',
        url: imageUrl
      }
    }),
    ...(wordCount && { wordCount }),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    }
  }

  return <StructuredData data={schema} id="article-schema" />
}

// Breadcrumb Schema for navigation hierarchy
interface BreadcrumbItem {
  name: string
  url: string
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[]
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }

  return <StructuredData data={schema} id="breadcrumb-schema" />
}
