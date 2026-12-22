import type { Metadata } from 'next'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { ingredientsListQuery } from '@/sanity/queries'
import IngredientsClient from './IngredientsClient'
import Breadcrumbs from '@/components/Breadcrumbs'
import StructuredData from '@/components/StructuredData'
import HubIndex from '@/components/HubIndex'
import SectionHeading from '@/components/SectionHeading'
import { OG_IMAGE } from '@/lib/og'

export const metadata: Metadata = {
  title: 'Cocktail Ingredients Guide',
  description: 'Ingredient guides for bartenders who want to know what they\'re working with. Spirits, liqueurs, mixers, bitters, and garnishes, explained properly.',
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/field-manual/ingredients/',
  },
  openGraph: {
    title: 'Cocktail Ingredients Guide | Jerry Can Spirits®',
    description: 'Ingredient guides for bartenders who want to know what they\'re working with. Spirits, liqueurs, mixers, bitters, and garnishes, explained properly.',
    url: 'https://jerrycanspirits.co.uk/field-manual/ingredients/',
    siteName: 'Jerry Can Spirits®',
    locale: 'en_GB',
    type: 'website',
    images: OG_IMAGE,
  },
  twitter: {
    card: 'summary_large_image' as const,
    title: 'Cocktail Ingredients Guide | Jerry Can Spirits®',
    description: 'Ingredient guides for bartenders who want to know what they\'re working with. Spirits, liqueurs, mixers, bitters, and garnishes, explained properly.',
    images: OG_IMAGE,
  },
}

// This is now a Server Component - data fetching happens server-side
export default async function IngredientsPage() {
  // Fetch ingredients server-side using optimized list query
  // Only fetches fields needed for preview cards (not full usage/tips/storage)
  const ingredients = await client.fetch(ingredientsListQuery, {}, { next: { revalidate: 3600 } })

  // ItemList of URL references only; the full Article schema lives on each
  // ingredient page. No publisher here: ItemList extends Intangible, not
  // CreativeWork, so publisher is not a valid property and Ahrefs flagged it
  // as a schema.org validation error. The Organization is already tied to the
  // site by the WebSite node's publisher, emitted on every page.
  // CollectionPage wraps the list so the page can carry dateModified (a
  // CreativeWork property): the latest change among the ingredients listed.
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Jerry Can Spirits Ingredient Guides',
    description: 'Cocktail ingredient guides: spirits, liqueurs, bitters, mixers, fresh ingredients and garnishes.',
    url: 'https://jerrycanspirits.co.uk/field-manual/ingredients/',
    dateModified: ingredients.reduce(
      (latest: string, item: { _updatedAt: string }) => (item._updatedAt > latest ? item._updatedAt : latest),
      '',
    ),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: ingredients.length,
      itemListElement: ingredients.map((item: { name: string; slug: { current: string } }, index: number) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: `https://jerrycanspirits.co.uk/field-manual/ingredients/${item.slug.current}/`,
      })),
    },
  }

  // Pass data to Client Component for interactive UI
  return (
    <>
      <StructuredData data={itemListSchema} id="ingredients-itemlist-schema" />
      <section className="band-dark pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Field Manual', href: '/field-manual' },
              { label: 'Ingredients' },
            ]}
            className="mb-8"
          />
          <SectionHeading
            as="h1"
            eyebrow="Premium Ingredients"
            intro="Every great cocktail starts with quality ingredients. Discover our carefully curated selection of spirits, mixers, and fresh components that elevate your home bar."
          >
            Quality Components
            <br />
            <span className="text-gold-300">Exceptional Results</span>
          </SectionHeading>
        </div>
      </section>
      <Suspense>
        <IngredientsClient ingredients={ingredients} />
      </Suspense>
      <HubIndex
        heading={`All ${ingredients.length} ingredients, A to Z`}
        items={ingredients.map((i: { name: string; slug: { current: string } }) => ({
          name: i.name,
          href: `/field-manual/ingredients/${i.slug.current}/`,
        }))}
      />
    </>
  )
}
