import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PortableText } from 'next-sanity'
import type { PortableTextBlock, PortableTextComponents } from 'next-sanity'
import { client } from '@/sanity/lib/client'
import { dispatchBySlugQuery, dispatchesSitemapQuery } from '@/sanity/queries'
import Breadcrumbs from '@/components/Breadcrumbs'
import SectionHeading from '@/components/SectionHeading'
import StructuredData from '@/components/StructuredData'
import ShareButton from '@/components/ShareButton'
import ImageCredit from '@/components/ImageCredit'
import FirstPourSignup from '@/components/FirstPourSignup'
import { fieldManualComponents } from '@/components/FieldManualPortableText'
import { blockPlainText, headingSlug } from '@/lib/sanity-text'
import { OG_IMAGE } from '@/lib/og'
import { ORG_REF, authorRefFor, imageWithCredit, TEAM_SLUGS } from '@/lib/jsonLd'

const BASE = 'https://jerrycanspirits.co.uk/field-manual/dispatches/'

interface BodyImage {
  _type: 'image'
  _key: string
  url?: string
  alt?: string
  caption?: string
  credit?: string
  width?: number
  height?: number
}

interface Neighbour {
  title: string
  slug: { current: string }
}

interface Dispatch {
  _id: string
  title: string
  slug: { current: string }
  period?: string
  excerpt: string
  author: string
  publishedAt: string
  updatedAt?: string
  metaTitle?: string
  metaDescription?: string
  heroImage?: string
  heroImageAlt?: string
  heroImageCredit?: string
  body: PortableTextBlock[]
  older: Neighbour | null
  newer: Neighbour | null
}

interface PageProps {
  params: Promise<{ slug: string }>
}

// The Field Manual's prose styles plus photographs between paragraphs, which
// only a dispatch carries.
const components: PortableTextComponents = {
  ...fieldManualComponents,
  types: {
    ...fieldManualComponents.types,
    image: ({ value }: { value: BodyImage }) =>
      value.url ? (
        <figure className="my-10">
          <Image
            src={value.url}
            alt={value.alt || ''}
            width={value.width || 1600}
            height={value.height || 1067}
            className="w-full h-auto rounded-xl"
            sizes="(max-width: 896px) 100vw, 832px"
          />
          {value.caption && <figcaption className="mt-3 text-sm text-parchment-400">{value.caption}</figcaption>}
          <ImageCredit credit={value.credit} />
        </figure>
      ) : null,
  },
}

// A long dispatch is cut into chapters at each H2, and each chapter gets its
// own band, light and dark in turn, so a 3,000-word read is not one wall of
// cream (Dan, 22 Dec 2026). Anything before the first H2 is an untitled opening.
interface Chapter {
  heading?: string
  blocks: PortableTextBlock[]
}

function toChapters(body: PortableTextBlock[]): Chapter[] {
  const chapters: Chapter[] = []
  for (const block of body) {
    if (block._type === 'block' && block.style === 'h2') {
      chapters.push({ heading: blockPlainText(block as Parameters<typeof blockPlainText>[0]), blocks: [block] })
    } else if (chapters.length === 0) {
      chapters.push({ blocks: [block] })
    } else {
      chapters[chapters.length - 1].blocks.push(block)
    }
  }
  return chapters
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export async function generateStaticParams() {
  const dispatches = await client.fetch<{ slug: { current: string } }[]>(dispatchesSitemapQuery)
  return dispatches.map(({ slug }) => ({ slug: slug.current }))
}

export const dynamicParams = true

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const dispatch = await client.fetch<Dispatch | null>(dispatchBySlugQuery, { slug })
  if (!dispatch) return { title: 'Dispatch Not Found' }

  const title = dispatch.metaTitle || dispatch.title
  const description = dispatch.metaDescription || dispatch.excerpt
  const url = `${BASE}${dispatch.slug.current}/`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Jerry Can Spirits®`,
      description,
      url,
      images: dispatch.heroImage ? [dispatch.heroImage] : OG_IMAGE,
      type: 'article',
    },
  }
}

export default async function DispatchPage({ params }: PageProps) {
  const { slug } = await params
  const dispatch = await client.fetch<Dispatch | null>(dispatchBySlugQuery, { slug })
  if (!dispatch) notFound()

  const chapters = toChapters(dispatch.body ?? [])
  const headed = chapters.filter((c) => c.heading)
  // The sign-up sits on dark when the last chapter is light; after a dark
  // chapter it goes on light in a green panel, so two bands never match.
  const lastIsDark = chapters.length % 2 === 0

  const url = `${BASE}${dispatch.slug.current}/`
  const authorSlug = TEAM_SLUGS[dispatch.author]

  const postingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: dispatch.title,
    description: dispatch.excerpt,
    // Google wants an image on every article; until an entry has a photo it
    // carries the site's default share image rather than null.
    image: imageWithCredit(dispatch.heroImage, dispatch.heroImageCredit) ?? OG_IMAGE[0].url,
    author: authorRefFor(dispatch.author),
    publisher: ORG_REF,
    datePublished: dispatch.publishedAt,
    dateModified: dispatch.updatedAt || dispatch.publishedAt,
    mainEntityOfPage: url,
    isPartOf: { '@type': 'Blog', name: 'Dispatches', url: BASE },
  }

  return (
    <>
      <StructuredData data={postingSchema} id="dispatch-schema" />

      <section className="band-dark pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Field Manual', href: '/field-manual/' },
              { label: 'Dispatches', href: '/field-manual/dispatches/' },
              { label: dispatch.title },
            ]}
            className="mb-8"
          />

          <header>
            {dispatch.heroImage && (
              <figure className="mb-8">
                <div className="relative aspect-video sm:aspect-2/1 rounded-xl overflow-hidden">
                  <Image
                    src={dispatch.heroImage}
                    alt={dispatch.heroImageAlt || ''}
                    fill
                    className="object-cover"
                    sizes="(max-width: 896px) 100vw, 896px"
                    priority
                  />
                </div>
                <ImageCredit credit={dispatch.heroImageCredit} />
              </figure>
            )}

            {dispatch.period && (
              <p className="text-gold-300 text-sm font-semibold uppercase tracking-wider mb-4">{dispatch.period}</p>
            )}
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6 text-balance">{dispatch.title}</h1>
            <p className="text-xl text-parchment-300 leading-relaxed">{dispatch.excerpt}</p>

            <div className="mt-6 pt-6 border-t border-gold-500/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                {authorSlug ? (
                  <Link
                    href={`/about/team/${authorSlug}/`}
                    className="text-white font-semibold hover:text-gold-300 transition-colors"
                  >
                    {dispatch.author}
                  </Link>
                ) : (
                  <span className="text-white font-semibold">{dispatch.author}</span>
                )}
                <p className="text-parchment-400 text-sm">
                  {formatDate(dispatch.publishedAt)}
                  {dispatch.updatedAt && dispatch.updatedAt !== dispatch.publishedAt && (
                    <span> · Updated {formatDate(dispatch.updatedAt)}</span>
                  )}
                </p>
              </div>
              <ShareButton
                title={`${dispatch.title} | Jerry Can Spirits`}
                text={dispatch.title}
                url={url}
                buttonText="Share"
              />
            </div>
          </header>

          {headed.length >= 3 && (
            <nav aria-label="Chapters" className="mt-10">
              <p className="text-gold-300 text-sm font-semibold uppercase tracking-wider mb-3">In this dispatch</p>
              <ol className="space-y-2">
                {headed.map((chapter, index) => (
                  <li key={chapter.heading}>
                    <a
                      href={`#${headingSlug(chapter.heading as string)}`}
                      className="text-parchment-300 hover:text-gold-300 transition-colors flex gap-3"
                    >
                      <span className="text-gold-500/60">{index + 1}.</span>
                      {chapter.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </section>

      {chapters.map((chapter, index) =>
        index % 2 === 0 ? (
          <section key={index} className="band-light py-12">
            <article className="ground-plain max-w-4xl mx-auto px-4 py-10 sm:px-8 sm:rounded-2xl lg:px-12">
              <PortableText value={chapter.blocks} components={components} />
            </article>
          </section>
        ) : (
          <section key={index} className="band-dark py-12">
            <article className="band-light ground-plain max-w-4xl mx-auto px-4 py-10 sm:px-8 sm:rounded-2xl lg:px-12">
              <PortableText value={chapter.blocks} components={components} />
            </article>
          </section>
        ),
      )}

      <section className={`${lastIsDark ? 'band-light' : 'band-dark'} py-12`}>
        <div className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8${lastIsDark ? ' bg-jerry-green-800 rounded-xl py-10' : ''}`}>
          <SectionHeading
            eyebrow="By email"
            intro="Each dispatch goes to our email list the week it is written. Sign up and the First Pour book comes first."
          >
            Get the next one.
          </SectionHeading>
          <FirstPourSignup />
        </div>

        {(dispatch.older || dispatch.newer) && (
          <nav aria-label="More dispatches" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid sm:grid-cols-2 gap-4">
            {dispatch.older ? (
              <Link
                href={`/field-manual/dispatches/${dispatch.older.slug.current}/`}
                className="group bg-jerry-green-800/30 rounded-lg p-4 border border-gold-500/20 hover:border-gold-400/40 transition-colors"
              >
                <span className="block text-parchment-400 text-sm mb-1">Earlier</span>
                <span className="text-white group-hover:text-gold-300 transition-colors font-semibold">{dispatch.older.title}</span>
              </Link>
            ) : (
              <div />
            )}
            {dispatch.newer && (
              <Link
                href={`/field-manual/dispatches/${dispatch.newer.slug.current}/`}
                className="group bg-jerry-green-800/30 rounded-lg p-4 border border-gold-500/20 hover:border-gold-400/40 transition-colors sm:text-right"
              >
                <span className="block text-parchment-400 text-sm mb-1">Later</span>
                <span className="text-white group-hover:text-gold-300 transition-colors font-semibold">{dispatch.newer.title}</span>
              </Link>
            )}
          </nav>
        )}

        <div className="text-center mt-8">
          <Link href="/field-manual/dispatches/" className="inline-block px-6 py-3 text-gold-300 hover:text-gold-400 transition-colors">
            All dispatches
          </Link>
        </div>
      </section>
    </>
  )
}
