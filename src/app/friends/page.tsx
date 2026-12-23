import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import StructuredData from '@/components/StructuredData'
import Breadcrumbs from '@/components/Breadcrumbs'
import ScrollReveal from '@/components/ScrollReveal'
import ScrollRow from '@/components/ScrollRow'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'
import { safeJsonLd } from '@/lib/jsonLd'
import { CHARITY_DESCRIPTION, CHARITY_LOGO, CHARITY_LOGO_ALT, CHARITY_NAME, CHARITY_STATEMENT_FULL, CHARITY_WEBSITE } from '@/lib/charity'
import { ORG_REF } from '@/lib/jsonLd'

export const metadata: Metadata = {
  title: "Friends & Partners",
  description: "Meet the distilleries, suppliers, and partners who help make Jerry Can Spirits possible. Quality spirits need quality partnerships.",
  alternates: {
    canonical: "https://jerrycanspirits.co.uk/friends/",
  },
  openGraph: {
    ...baseOpenGraph,
    title: "Friends & Partners | Jerry Can Spirits®",
    description: "Our trusted partners, from distilleries to suppliers, who help us make spirits we're proud of",
    url: "https://jerrycanspirits.co.uk/friends/",
  },
}

// Community partners - Grassroots sponsorships and community support
const communityPartners = [
  {
    name: CHARITY_NAME,
    location: "United Kingdom",
    description: `${CHARITY_STATEMENT_FULL} ${CHARITY_DESCRIPTION}`,
    website: CHARITY_WEBSITE,
    speciality: "Our Charity Partner",
    logo: CHARITY_LOGO.primaryLight,
    logoAlt: CHARITY_LOGO_ALT,
  },
  {
    name: "Worcester RFC Mixed Ability",
    location: "Worcester, United Kingdom",
    description: "We sponsor Man of the Match for Worcester RFC's Mixed Ability Men's team for the 2025/26 season. Mixed Ability rugby breaks down barriers, welcoming players of all abilities to train and play together. It's grassroots sport at its best: inclusive, community-driven, and built on the idea that everyone deserves a place on the pitch. We've also supported Danny Hughes, our Armed Forces Champion and a friend of the company, on the team's tour of Belgium.",
    website: "https://worcesterrfc.rfu.club/teams/worcester-rfc-mixed-ability-men/470363/profile",
    instagram: "https://www.instagram.com/worcesterrfcma",
    facebook: "https://www.facebook.com/WorcesterRFCMA",
    speciality: "Mixed Ability Rugby",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/040727be-1e59-4528-ebc5-c0472f589300/public",
  },
  {
    name: "Trust A Veteran®",
    location: "United Kingdom",
    description: "Trust A Veteran® is a directory connecting people with high quality, reliable businesses owned and run by Armed Forces veterans. The values at the heart of the directory — loyalty, integrity, discipline, courage, selfless commitment, respect — are the same ones that shaped everyone listed in it. We're a member because it means something.",
    website: "https://www.trustaveteran.com/",
    facebook: "https://www.facebook.com/TrustAVeteran",
    instagram: "https://www.instagram.com/trust_a_veteran_uk/",
    speciality: "Veteran Business Directory",
    logo: "/images/partners/trust-a-veteran.png",
  },
  {
    name: "Pat Smith Comedy",
    location: "Essex, United Kingdom",
    description: "Pat Smith is an Essex-born ex-soldier and award-winning stand-up comedian. He has won Leicester Comedy Festival's Laughter Craft Gong, Frog and Bucket's Beat The Frog, and the inaugural Colchester Comedian of the Year. His comedy draws on military life, family, and everyday observation. Online, his skits have reached millions across YouTube and TikTok. He supported Jim Davidson on tour and has a 30-minute special on Ustreme TV. In 2026 he is running the London Marathon for Tom Harrison House, a specialist addiction recovery centre. The military connection is real. So is the work.",
    website: "https://www.patsmithcomedy.com",
    instagram: "https://www.instagram.com/patsmithcomedy/",
    facebook: "https://www.facebook.com/patsmithcomedy/",
    youtube: "https://www.youtube.com/channel/UCgxTzheaisuVzk9iH52eLsw",
    speciality: "Stand-up Comedy & Content Creation",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/a4457c70-4906-4c5c-67ba-42d7846ae700/public",
    circular: true,
  },
]

// Brand ambassadors - people who take the brand with them and speak in
// their own words. Distinct from trade partners and sponsorships.
const brandAmbassadors = [
  {
    name: "TMS Creations",
    location: "United Kingdom",
    description: "TMS Creations is a veteran-owned workshop building custom pens, hard-wearing apparel, and man bar builds that earn their place in your everyday kit. Bob Lovell of TMS Creations is our first brand ambassador, taking Jerry Can Spirits with him and speaking about it in his own words.",
    website: "https://tmscreations.com/",
    speciality: "Workshop Pens, Apparel & Man Bar Builds",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/1e187fa3-d9ad-45ae-984e-98529fddb200/public",
    // The supplied artwork is the white logo, so it needs a dark plate.
    darkLogo: true,
  },
]

// Partner data - Add your partners here
const partners = [
  {
    name: "Croxsons",
    location: "Crayford, United Kingdom",
    description: "Founded in 1872, Croxsons is one of Britain's longest-established glass packaging specialists. Five generations of the same family have built it into a trusted supplier to spirits, food, and drinks producers across the UK. Every bottle of Expedition Spiced Rum starts here. Heritage that matches the standards we hold ourselves to.",
    website: "https://www.croxsons.com",
    speciality: "Glass Bottles & Packaging",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/2483f006-f7a7-40fb-ee1e-57de23acf700/public",
    featured: true,
  },
  {
    name: "Harlequin Print Group",
    location: "Pontyclun, South Wales",
    description: "Established in 1997, Harlequin Print Group has grown to become a leading producer of high quality retail cartons. Our packaging partner provides market-leading material across retail packaging, digital print, signage and graphic design, ensuring our products are presented with the quality they deserve.",
    website: "https://harlequinprintgroup.co.uk/",
    speciality: "Retail Packaging & Print",
    logo: "/images/partners/Harlequin_Logo.webp",
    featured: true,
  },
  {
    name: "Label Apeel Limited",
    location: "Thurmaston, Leicester, United Kingdom",
    description: "Our label manufacturer, based in Thurmaston, Leicester. Label Apeel produce labels across a wide range of industries, working with brands that hold their packaging to an exacting standard. They produce the labels on every bottle of Expedition Spiced Rum. The label is the first thing a customer sees. It has to be right.",
    website: "https://labelapeel.co.uk",
    speciality: "Label Manufacturing",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/aa42e11c-95ea-47bc-f066-a0e6d8c4fd00/public",
    featured: true,
  },
  {
    name: "The Engraved Gift Workshop",
    location: "Chatburn, Lancashire",
    description: "Our barware partner, crafting the premium glasses and accessories that complement our spirits. Established in 2005 with a passion for natural products and personalisation, they create unique, elegant products that recipients truly want to use. Based in Lancashire, they source only the highest standard glassware and materials, bringing expertise in engraving and customisation. 'Etching Memories Into Exceptional Products'.",
    website: "https://the-engraved-gift-workshop.co.uk/",
    speciality: "Barware, Glassware & Engraving",
    logo: "/images/partners/The_Engraved_Gift_Workshop-logo.webp",
    featured: true,
  },
  {
    name: "British Distillers Alliance",
    location: "United Kingdom",
    description: "The British Distillers Alliance is the trade body representing distillers across the United Kingdom, from established producers to independent craft operations. Membership signals commitment to industry standards, regulatory practice, and the wider distilling community. We're members because the craft is stronger when its makers speak together.",
    website: "https://www.britishdistillersalliance.com/",
    speciality: "UK Distillers Trade Body",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/77cd3e56-0502-4357-8e97-447c31960c00/public",
    featured: true,
  },
  {
    name: "Ecologi",
    location: "Edinburgh, United Kingdom",
    description: "Ecologi funds tree planting and carbon removal projects. Every Jerry Can Spirits order funds one tree and 1kg of carbon removal through them, and every contribution shows on our public Ecologi profile.",
    website: "https://ecologi.com/jerry-can-spirits",
    shopUrl: "/shop/product/uk-tree-fund/",
    shopUrlLabel: "Add UK Tree Planting",
    speciality: "Tree Planting & Carbon Removal",
    logo: "https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/d477a1e2-da59-447e-bf4d-f44c43f64400/public",
    badge: "https://api.ecologi.com/badges/trees/69cf809ea3c16250680afe34?white=true&treeOnly=true",
    featured: true,
  },
  {
    name: "L Barsby Photography",
    location: "Thornton-Cleveleys, Lancashire",
    description: "A Lancashire photographer shooting bars, restaurants and drinks products, with automotive and family portraits alongside. L Barsby Photography shot our December 2026 session: the bottle, the serves and the founder portrait you see across this site. Small business backing small business. Bars, restaurants and drinks brands can ask for a free quote through the website.",
    website: "https://www.lbarsbyphotography.co.uk/",
    facebook: "https://www.facebook.com/profile.php?id=61577703621254",
    speciality: "Product & Hospitality Photography",
    logo: "https://cdn.sanity.io/images/5mtjmb0t/production/a920bb186dd00ea918880461b9acf60838a8578e-954x682.jpg?rect=180,125,585,440",
    featured: true,
  },
  {
    name: "Fever-Tree",
    location: "London, United Kingdom",
    description: "The world's leading premium mixer brand, partnering with Jerry Can Spirits to create the perfect serve. Founded in 2004 with a mission to provide the best-tasting, naturally-sourced mixers, Fever-Tree sources the finest ingredients from around the world. From their iconic Indian Tonic Water to their expanding range of premium mixers, Fever-Tree shares our commitment to quality and craftsmanship, ensuring every cocktail reaches its full potential.",
    website: "https://fever-tree.com/en-gb",
    speciality: "Premium Mixers & Tonics",
    logo: "/images/partners/fever-tree.webp",
    featured: true,
  },
]

export default function FriendsPage() {
  // Structured data for SEO
  const structuredData = [
    // CollectionPage schema
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Friends & Partners | Jerry Can Spirits",
      "description": "Meet the distilleries, suppliers, and community organisations who help make Jerry Can Spirits possible. Quality spirits need quality partnerships.",
      "url": "https://jerrycanspirits.co.uk/friends/",
      "mainEntity": {
        "@type": "ItemList",
        "name": "Jerry Can Spirits Partners",
        "numberOfItems": partners.length + communityPartners.length + brandAmbassadors.length,
        "itemListElement": [
          ...partners.map((partner, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "Organization",
              "name": partner.name,
              "url": partner.website,
              "description": partner.description,
            }
          })),
          ...communityPartners.map((partner, index) => ({
            "@type": "ListItem",
            "position": partners.length + index + 1,
            "item": {
              "@type": partner.name === CHARITY_NAME ? "NGO" : "SportsOrganization",
              "name": partner.name,
              "url": partner.website,
              "description": partner.description,
            }
          })),
          ...brandAmbassadors.map((partner, index) => ({
            "@type": "ListItem",
            "position": partners.length + communityPartners.length + index + 1,
            "item": {
              "@type": "Organization",
              "name": partner.name,
              "url": partner.website,
              "description": partner.description,
            }
          })),
        ]
      }
    },
    // BreadcrumbList schema
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://jerrycanspirits.co.uk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Friends & Partners"
        }
      ]
    },
    // SportsOrganization schema for Worcester RFC MA with sponsorship
    {
      "@context": "https://schema.org",
      "@type": "SportsOrganization",
      "name": "Worcester RFC Mixed Ability",
      "description": "Worcester RFC's Mixed Ability Men's rugby team. Mixed Ability rugby breaks down barriers, welcoming players of all abilities to train and play together.",
      "sport": "Rugby Union",
      "url": "https://worcesterrfc.rfu.club/teams/worcester-rfc-mixed-ability-men/470363/profile",
      "sameAs": [
        "https://www.instagram.com/worcesterrfcma",
        "https://www.facebook.com/WorcesterRFCMA"
      ],
      "location": {
        "@type": "Place",
        "name": "Worcester Rugby Football Club",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Worcester",
          "addressCountry": "GB",
          "postalCode": "WR3 8ZF"
        }
      },
      "sponsor": ORG_REF
    }
  ]

  return (
    <>
      <StructuredData data={structuredData} />
      <div>
        {/* Header */}
        <section className="band-dark pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <Breadcrumbs
              items={[
                { label: 'Friends & Partners' },
              ]}
              className="mb-8"
            />

            <SectionHeading
              as="h1"
              eyebrow="Community & Partnerships"
              intro={
                <>
                  Good rum doesn&apos;t happen in isolation. These are the people who help make Jerry Can Spirits what it is. Distilleries, suppliers, collaborators. Each one chosen carefully.
                </>
              }
            >
              Friends of Jerry Can Spirits
            </SectionHeading>

            {/* Mission Statement */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-jerry-green-800/20 border border-gold-500/30 rounded-lg p-8">
                <SectionHeading eyebrow="Working Together"
                  intro={
                    <>
                      We&apos;re a small team. We rely on good partners to make this work. From our distilling partner to Harlequin who sort our packaging, every partner contributes something we couldn&apos;t do alone.
                    </>
                  }
                >
                  Why Partnerships Matter
                </SectionHeading>
                <p className="text-parchment-200 leading-relaxed text-center max-w-2xl mx-auto">
                  If you&apos;re a supplier, distillery, or business that shares how we think, <Link href="/contact/" className="text-gold-500 hover:text-gold-400 underline">get in touch</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Partners */}
        {partners.filter(p => p.featured).length > 0 && (
          <section className="band-light py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading eyebrow="The Partners">
                Featured Partners
              </SectionHeading>
              <div className="grid grid-cols-1 gap-8">
                {partners
                  .filter(partner => partner.featured)
                  .map((partner, index) => (
                    <ScrollReveal key={index}>
                    <div
                      className="bg-jerry-green-800/20 border border-gold-500/30 rounded-lg p-8 hover:border-gold-500/50 transition-all"
                    >
                      <div className="grid md:grid-cols-[200px_1fr] gap-6">
                        {/* Logo */}
                        <div className="flex items-center justify-center">
                          {'badge' in partner && partner.badge ? (
                            <div className="relative flex items-center justify-center w-40 h-40 shrink-0">
                              <Image
                                src={partner.badge as string}
                                alt={`${partner.name} badge showing the number of trees Jerry Can Spirits has planted`}
                                width={160}
                                height={160}
                                className="object-contain"
                              />
                            </div>
                          ) : (
                            <div className="relative w-40 h-40 rounded-full overflow-hidden border-2 border-gold-500/30 bg-white shrink-0">
                              <Image
                                src={partner.logo}
                                alt={`${partner.name} logo`}
                                fill
                                className="object-contain p-4"
                              />
                            </div>
                          )}
                        </div>

                        {/* Partner Info */}
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                            <div>
                              <h3 className="text-2xl font-serif font-bold text-gold-400 mb-2">
                                {partner.name}
                              </h3>
                              <p className="text-gold-500/80 text-sm mb-1">
                                {partner.location}
                              </p>
                              <p className="text-gold-500/80 text-sm">
                                {partner.speciality}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <a
                                href={partner.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-6 py-2 bg-gold-500 text-jerry-green-900 font-semibold rounded-lg hover:bg-gold-400 transition-colors"
                              >
                                Visit Website
                              </a>
                              {'shopUrl' in partner && partner.shopUrl && (
                                <Link
                                  href={partner.shopUrl as string}
                                  className="inline-block px-6 py-2 bg-jerry-green-800/60 text-gold-300 font-semibold rounded-lg hover:bg-jerry-green-800 border border-gold-500/30 transition-colors"
                                >
                                  {'shopUrlLabel' in partner ? partner.shopUrlLabel as string : 'Shop'}
                                </Link>
                              )}
                            </div>
                          </div>
                          <p className="text-parchment-200 leading-relaxed">
                            {partner.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    </ScrollReveal>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* The people: community partners, the wider partner list and the
            ambassadors share one dark band. */}
        <section className="band-dark py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {/* Community & Grassroots */}
              {communityPartners.length > 0 && (
                <div>
                  <SectionHeading eyebrow="The Community"
                    intro={
                      <>
                        Beyond our trade partnerships, we back the people and organisations that matter to us. As a veteran-owned business, community isn&apos;t a marketing angle. It&apos;s just what we do.
                      </>
                    }
                  >
                    Community & Grassroots
                  </SectionHeading>
                  <ScrollRow
                    ariaLabel="Community and grassroots partners"
                    cols="md:grid-cols-2 lg:grid-cols-3"
                    items={communityPartners.map((partner, index) => (
                      <div
                        key={index}
                        className="h-full bg-jerry-green-800/20 border border-gold-500/20 rounded-lg p-6 hover:border-gold-500/40 transition-all"
                      >
                        {/* Logo / Headshot */}
                        {'circular' in partner && partner.circular ? (
                          <div className="flex items-center justify-center mb-4">
                            <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-gold-500/30 shrink-0">
                              <Image
                                src={partner.logo}
                                alt={partner.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center mb-4">
                            <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-gold-500/30 bg-white shrink-0">
                              <Image
                                src={partner.logo}
                                alt={partner.logoAlt ?? `${partner.name} logo`}
                                fill
                                className="object-contain p-3"
                              />
                            </div>
                          </div>
                        )}

                        <h3 className="text-xl font-serif font-bold text-gold-400 mb-1">
                          {partner.name}
                        </h3>
                        <p className="text-gold-500/80 text-sm mb-1">
                          {partner.location}
                        </p>
                        <p className="text-gold-500/80 text-sm mb-3">
                          {partner.speciality}
                        </p>
                        <p className="text-parchment-200 text-sm mb-4 leading-relaxed">
                          {partner.description}
                        </p>

                        {/* Links */}
                        <div className="flex flex-wrap gap-2">
                          {partner.website && (
                            <a
                              href={partner.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-gold-500/20 text-gold-400 text-sm font-medium rounded-lg hover:bg-gold-500/30 border border-gold-500/30 transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                              Website
                            </a>
                          )}
                          {partner.facebook && (
                            <a
                              href={partner.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-jerry-green-800/40 text-parchment-300 text-sm font-medium rounded-lg hover:bg-jerry-green-800/60 border border-gold-500/20 transition-colors"
                              aria-label={`${partner.name} on Facebook`}
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                              </svg>
                              Facebook
                            </a>
                          )}
                          {partner.instagram && (
                            <a
                              href={partner.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-jerry-green-800/40 text-parchment-300 text-sm font-medium rounded-lg hover:bg-jerry-green-800/60 border border-gold-500/20 transition-colors"
                              aria-label={`${partner.name} on Instagram`}
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                              </svg>
                              Instagram
                            </a>
                          )}
                          {'youtube' in partner && partner.youtube && (
                            <a
                              href={partner.youtube}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-jerry-green-800/40 text-parchment-300 text-sm font-medium rounded-lg hover:bg-jerry-green-800/60 border border-gold-500/20 transition-colors"
                              aria-label={`${partner.name} on YouTube`}
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                              </svg>
                              YouTube
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  />
                </div>
              )}

              {/* All Partners */}
              {partners.filter(p => !p.featured).length > 0 && (
                <div>
                  <SectionHeading eyebrow="The Wider Circle">
                    Our Partners
                  </SectionHeading>
                  <ScrollRow
                    ariaLabel="Our partners"
                    cols="md:grid-cols-2 lg:grid-cols-3"
                    items={partners
                      .filter(partner => !partner.featured)
                      .map((partner, index) => (
                        <div
                          key={index}
                          className="h-full bg-jerry-green-800/20 border border-gold-500/20 rounded-lg p-6 hover:border-gold-500/40 transition-all"
                        >
                          {/* Logo */}
                          <div className="flex items-center justify-center bg-white rounded-lg p-4 mb-4 border border-gold-500/20 h-32">
                            <div className="relative w-full h-full">
                              <Image
                                src={partner.logo}
                                alt={`${partner.name} logo`}
                                fill
                                className="object-contain"
                              />
                            </div>
                          </div>

                          <h3 className="text-xl font-serif font-bold text-gold-400 mb-2">
                            {partner.name}
                          </h3>
                          <p className="text-gold-500/80 text-sm mb-3">
                            {partner.location}
                          </p>
                          <p className="text-parchment-200 text-sm mb-4 leading-relaxed line-clamp-3">
                            {partner.description}
                          </p>
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full text-center px-4 py-2 bg-gold-500/20 text-gold-400 font-semibold rounded-lg hover:bg-gold-500/30 border border-gold-500/30 transition-colors"
                          >
                            Visit Website
                          </a>
                        </div>
                      ))}
                  />
                </div>
              )}

              {/* Brand Ambassadors */}
              {brandAmbassadors.length > 0 && (
                <div>
                  <SectionHeading eyebrow="The Ambassadors" intro="Ambassadors take Jerry Can Spirits with them and speak about it in their own words. More will follow.">
                    Brand Ambassadors
                  </SectionHeading>
                  <ScrollRow
                    ariaLabel="Brand ambassadors"
                    cols="md:grid-cols-2 lg:grid-cols-3"
                    items={brandAmbassadors.map((ambassador, index) => (
                      <div
                        key={index}
                        className="h-full bg-jerry-green-800/20 border border-gold-500/20 rounded-lg p-6 hover:border-gold-500/40 transition-all"
                      >
                        <div className="flex items-center justify-center mb-4">
                          <div className={`relative w-28 h-28 rounded-full overflow-hidden border-2 border-gold-500/30 shrink-0 ${'darkLogo' in ambassador && ambassador.darkLogo ? 'bg-jerry-green-900' : 'bg-white'}`}>
                            <Image
                              src={ambassador.logo}
                              alt={`${ambassador.name} logo`}
                              fill
                              className="object-contain p-3"
                            />
                          </div>
                        </div>
                        <h3 className="text-xl font-serif font-bold text-gold-400 mb-1">
                          {ambassador.name}
                        </h3>
                        <p className="text-gold-500/80 text-sm mb-1">
                          {ambassador.location}
                        </p>
                        <p className="text-gold-500/80 text-sm mb-3">
                          {ambassador.speciality}
                        </p>
                        <p className="text-parchment-200 text-sm mb-4 leading-relaxed">
                          {ambassador.description}
                        </p>
                        <a
                          href={ambassador.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-gold-500/20 text-gold-400 text-sm font-medium rounded-lg hover:bg-gold-500/30 border border-gold-500/30 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Website
                        </a>
                      </div>
                    ))}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Joining: the invitation and what a partner gets from it. */}
        <section className="band-light py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Become a Friend CTA */}
            <div className="text-center p-12 bg-linear-to-br from-jerry-green-800/30 to-jerry-green-900/30 border border-gold-500/30 rounded-lg mb-16">
              <SectionHeading eyebrow="Join Us"
                intro={
                  <>
                    We work with businesses and people who build things properly. Distilleries, suppliers, content creators. If what you do aligns with how we think, we&apos;re interested.
                  </>
                }
              >
                Become a Friend of Jerry Can Spirits
              </SectionHeading>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact/"
                  className="inline-block px-8 py-3 bg-gold-500 text-jerry-green-900 font-semibold rounded-lg hover:bg-gold-400 transition-colors"
                >
                  Get In Touch
                </Link>
                <a
                  href="mailto:hello@jerrycanspirits.co.uk"
                  className="inline-block px-8 py-3 bg-jerry-green-800/40 text-gold-400 font-semibold rounded-lg hover:bg-jerry-green-800/60 border border-gold-500/30 transition-colors"
                >
                  Email Us Directly
                </a>
              </div>
            </div>

            {/* Partnership Benefits Section */}
            <ScrollRow
              ariaLabel="Partnership benefits"
              cols="md:grid-cols-3"
              items={[
                <ScrollReveal key="growth" delay={0} className="h-full">
                  <div className="text-center p-6 bg-jerry-green-800/10 border border-gold-500/20 rounded-lg h-full">
                    <h4 className="text-lg font-semibold text-gold-400 mb-2">
                      Community Growth
                    </h4>
                    <p className="text-parchment-300 text-sm">
                      We bring an audience that already cares about quality. That&apos;s useful for the right partners.
                    </p>
                  </div>
                </ScrollReveal>,
                <ScrollReveal key="success" delay={1} className="h-full">
                  <div className="text-center p-6 bg-jerry-green-800/10 border border-gold-500/20 rounded-lg h-full">
                    <h4 className="text-lg font-semibold text-gold-400 mb-2">
                      Shared Success
                    </h4>
                    <p className="text-parchment-300 text-sm">
                      A small community. Better when we support each other.
                    </p>
                  </div>
                </ScrollReveal>,
                <ScrollReveal key="recognition" delay={2} className="h-full">
                  <div className="text-center p-6 bg-jerry-green-800/10 border border-gold-500/20 rounded-lg h-full">
                    <h4 className="text-lg font-semibold text-gold-400 mb-2">
                      Quality Recognition
                    </h4>
                    <p className="text-parchment-300 text-sm">
                      Good work deserves to be seen. We use our platform to spotlight partners we believe in.
                    </p>
                  </div>
                </ScrollReveal>,
              ]}
            />
          </div>
        </section>

        {/* Questions */}
        <section className="band-dark py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* FAQ Section */}
            <div className="mb-16">
              {/* FAQ Schema */}
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: safeJsonLd({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                      {
                        "@type": "Question",
                        "name": "How can I become a Jerry Can Spirits partner?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "Get in touch via our contact page or email partnerships@jerrycanspirits.co.uk. Our approach to partnerships is shaped by the founders' military service and values, ensuring we work with those who share our dedication and integrity. We're interested in working with distilleries, suppliers, and businesses that share our commitment to quality. We'll have a chat about what we're both looking for and see if there's a fit."
                        }
                      },
                      {
                        "@type": "Question",
                        "name": "What kind of partners is Jerry Can Spirits looking for?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "We work with a range of partners - from distilleries who help with production to packaging suppliers, barware manufacturers, and premium mixer brands. We're always interested in hearing from businesses that share our values: quality over shortcuts, and honest straight-talking over corporate waffle."
                        }
                      },
                      {
                        "@type": "Question",
                        "name": "Does Jerry Can Spirits support veteran-owned businesses?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "Being veteran-owned ourselves, we're naturally keen to support other veteran businesses where we can. We also value and support reservists as part of our commitment to the armed forces community. If you're a veteran running a business that might complement what we do, we'd particularly like to hear from you."
                        }
                      },
                      {
                        "@type": "Question",
                        "name": "Can I stock Jerry Can Spirits products in my shop or bar?",
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": "We're always interested in talking to retailers, bars, and restaurants about stocking our products. Contact us at partnerships@jerrycanspirits.co.uk with details about your venue and what you're looking for. We're happy to discuss wholesale arrangements and support for your venue."
                        }
                      }
                    ]
                  })
                }}
              />

              <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-8 border border-gold-500/20">
                <SectionHeading eyebrow="Questions" intro="Common questions about working with us">
                  Partnership Questions
                </SectionHeading>

                <div className="space-y-6 max-w-3xl mx-auto">
                  <div className="border-b border-gold-500/10 pb-6">
                    <h3 className="text-lg font-semibold text-gold-300 mb-3">How can I become a Jerry Can Spirits partner?</h3>
                    <p className="text-parchment-200 leading-relaxed">
                      Get in touch via our <Link href="/contact/" className="text-gold-400 hover:text-gold-300 underline">contact page</Link> or email <a href="mailto:partnerships@jerrycanspirits.co.uk" className="text-gold-400 hover:text-gold-300 underline">partnerships@jerrycanspirits.co.uk</a>. Our approach to partnerships is shaped by the founders&apos; military service and values, ensuring we work with those who share our dedication and integrity. We&apos;re interested in working with distilleries, suppliers, and businesses that share our commitment to quality. We&apos;ll have a chat about what we&apos;re both looking for and see if there&apos;s a fit.
                    </p>
                  </div>

                  <div className="border-b border-gold-500/10 pb-6">
                    <h3 className="text-lg font-semibold text-gold-300 mb-3">What kind of partners is Jerry Can Spirits looking for?</h3>
                    <p className="text-parchment-200 leading-relaxed">
                      We work with a range of partners – from distilleries who help with production to packaging suppliers, barware manufacturers, and premium mixer brands. We&apos;re always interested in hearing from businesses that share our values: quality over shortcuts, and honest straight-talking over corporate waffle.
                    </p>
                  </div>

                  <div className="border-b border-gold-500/10 pb-6">
                    <h3 className="text-lg font-semibold text-gold-300 mb-3">Does Jerry Can Spirits support veteran-owned businesses?</h3>
                    <p className="text-parchment-200 leading-relaxed">
                      Being veteran-owned ourselves, we&apos;re naturally keen to support other veteran businesses where we can. We also value and support reservists as part of our commitment to the armed forces community. If you&apos;re a veteran running a business that might complement what we do, we&apos;d particularly like to hear from you.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-3">Can I stock Jerry Can Spirits products in my shop or bar?</h3>
                    <p className="text-parchment-200 leading-relaxed">
                      We&apos;re always interested in talking to retailers, bars, and restaurants about stocking our products. Contact us at <a href="mailto:partnerships@jerrycanspirits.co.uk" className="text-gold-400 hover:text-gold-300 underline">partnerships@jerrycanspirits.co.uk</a> with details about your venue and what you&apos;re looking for. We&apos;re happy to discuss wholesale arrangements and support for your venue.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Step CTA */}
            <div className="text-center p-12 bg-jerry-green-800/20 border border-gold-500/20 rounded-lg">
              <SectionHeading eyebrow="More Help" intro="Learn more about Jerry Can Spirits, our products, and how we work in our general FAQ section">
                More Questions?
              </SectionHeading>
              <Link
                href="/faq/"
                className="inline-flex items-center justify-center space-x-2 bg-gold-500 hover:bg-gold-400 text-jerry-green-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                <span>View All FAQs</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
