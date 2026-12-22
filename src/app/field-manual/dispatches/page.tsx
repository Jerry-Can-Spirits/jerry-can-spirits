import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { dispatchesListQuery } from '@/sanity/queries'
import Breadcrumbs from '@/components/Breadcrumbs'
import SectionHeading from '@/components/SectionHeading'
import StructuredData from '@/components/StructuredData'
import FirstPourSignup from '@/components/FirstPourSignup'
import { OG_IMAGE } from '@/lib/og'

export const revalidate = 3600

const TITLE = 'Dispatches: Notes From the Founders'
const DESCRIPTION =
  'Notes from the founders of Jerry Can Spirits: what happened, what it cost and what we did about it. Written once a month.'
const URL = 'https://jerrycanspirits.co.uk/field-manual/dispatches/'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} | Jerry Can Spirits®`,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Jerry Can Spirits®',
    locale: 'en_GB',
    type: 'website',
    images: OG_IMAGE,
  },
}

interface DispatchListItem {
  _id: string
  title: string
  slug: { current: string }
  period?: string | null
  excerpt: string
  author: string
  publishedAt: string
  heroImage?: string | null
  heroImageAlt?: string | null
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function DispatchesPage() {
  const dispatches = await client.fetch<DispatchListItem[]>(dispatchesListQuery)

  // URL references only, as on /guides/: the full BlogPosting lives on each
  // entry, and cut-down inline copies get flagged as incomplete markup.
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Dispatches',
    description: DESCRIPTION,
    url: URL,
    numberOfItems: dispatches.length,
    itemListElement: dispatches.map((d, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: d.title,
      url: `${URL}${d.slug.current}/`,
    })),
  }

  return (
    <>
      <StructuredData data={listSchema} id="dispatches-itemlist-schema" />
      <section className="band-dark pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Field Manual', href: '/field-manual/' }, { label: 'Dispatches' }]}
            className="mb-8"
          />
          <SectionHeading
            as="h1"
            eyebrow="Field Manual"
            intro="Once a month, one of the founders writes down what happened: the wins, the setbacks, what each cost and what we did about it. No press release. The business as it is."
          >
            Dispatches.
          </SectionHeading>
        </div>
      </section>

      <section className="band-light py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {dispatches.length === 0 ? (
            <p className="text-center text-parchment-300">The first dispatch is being written.</p>
          ) : (
            <ol className="space-y-8">
              {dispatches.map((d) => (
                <li key={d._id}>
                  <Link
                    href={`/field-manual/dispatches/${d.slug.current}/`}
                    className="group flex flex-col sm:flex-row overflow-hidden rounded-xl border border-gold-500/30 bg-linear-to-br from-parchment-200/10 to-parchment-400/5 transition-colors hover:border-gold-400/60"
                  >
                    {d.heroImage && (
                      <div className="relative aspect-video sm:aspect-auto sm:w-64 shrink-0">
                        <Image
                          src={d.heroImage}
                          alt={d.heroImageAlt || ''}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 256px"
                        />
                      </div>
                    )}
                    <div className="p-6 sm:p-8">
                      {d.period && (
                        <p className="text-gold-300 text-sm font-semibold uppercase tracking-wider mb-2">{d.period}</p>
                      )}
                      <h2 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
                        {d.title}
                      </h2>
                      <p className="text-parchment-300 leading-relaxed mb-4">{d.excerpt}</p>
                      <p className="text-parchment-400 text-sm">
                        {d.author}, {formatDate(d.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section className="band-dark py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="By email"
            intro="Each dispatch goes to our email list the week it is written. Sign up and the First Pour book comes first."
          >
            Get the next one.
          </SectionHeading>
          <FirstPourSignup />
        </div>
      </section>
    </>
  )
}
