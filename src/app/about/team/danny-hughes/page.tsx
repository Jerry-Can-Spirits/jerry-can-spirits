import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import SectionHeading from '@/components/SectionHeading'
import StructuredData from '@/components/StructuredData'
import TeamMeetRow from '@/components/TeamMeetRow'
import { OG_IMAGE } from '@/lib/og'
import { ORG_REF } from '@/lib/jsonLd'

// Placeholder page, 28 Sep 2026. The role and the description come from his
// role appointment letter (5 Oct 2026); photo added 23 Dec 2026; bio and quote
// are still to come. Fill the schema's description and the panel together.
const PHOTO = 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/01a0093c-e7df-4325-8bf0-e2db3f34d300/public'
// A square head-and-shoulders crop of the same portrait, cut by Cloudflare
// Images (trim=top;right;bottom;left in source pixels, 2160x3840).
const HEADSHOT = 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/01a0093c-e7df-4325-8bf0-e2db3f34d300/trim=400;0;1280;0,width=800'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Danny Hughes',
  jobTitle: 'Armed Forces Champion',
  url: 'https://jerrycanspirits.co.uk/about/team/danny-hughes/',
  image: PHOTO,
  worksFor: ORG_REF,
}

const DESCRIPTION =
  'Meet Danny Hughes, Armed Forces Champion. The focal point for the Armed Forces community at Jerry Can Spirits and keeper of our Covenant commitments.'

export const metadata: Metadata = {
  title: 'Danny Hughes - Armed Forces Champion',
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/about/team/danny-hughes/',
  },
  openGraph: {
    title: 'Danny Hughes - Armed Forces Champion | Jerry Can Spirits®',
    description: DESCRIPTION,
    url: 'https://jerrycanspirits.co.uk/about/team/danny-hughes',
    siteName: 'Jerry Can Spirits®',
    locale: 'en_GB',
    type: 'profile',
    images: OG_IMAGE,
  },
  twitter: {
    card: 'summary_large_image' as const,
    title: 'Danny Hughes - Armed Forces Champion | Jerry Can Spirits®',
    description: DESCRIPTION,
    images: OG_IMAGE,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function DannyHughesPage() {
  return (
    <div>
      <StructuredData data={personSchema} id="danny-hughes-person-schema" />

      {/* Who he is: header, photo, quick facts and the bio. */}
      <section className="band-dark pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'About', href: '/about/story' },
              { label: 'Team', href: '/about/team' },
              { label: 'Danny Hughes' },
            ]}
            className="mb-8"
          />

          <Link
            href="/about/team/"
            className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-400 transition-colors mb-8 group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Team</span>
          </Link>

          <SectionHeading as="h1">Danny Hughes</SectionHeading>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left column: photo and quick facts */}
            <div className="lg:col-span-1 space-y-6">
              <div className="relative aspect-square rounded-xl overflow-hidden border border-gold-500/20">
                <Image
                  src={HEADSHOT}
                  alt="Danny Hughes - Armed Forces Champion at Jerry Can Spirits"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  priority
                />
              </div>

              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <h3 className="text-lg font-serif font-bold text-gold-300 mb-4 pb-2 border-b border-gold-500/20">
                  Quick Facts
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Role</p>
                    <p className="text-parchment-200">Armed Forces Champion</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: the bio, once it arrives */}
            <div className="lg:col-span-2">
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gold-500/20 space-y-5">
                <h2 className="text-2xl font-serif font-bold text-white">About Danny</h2>
                <p className="text-parchment-200 leading-relaxed">Details to follow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamMeetRow current="danny-hughes" />
    </div>
  )
}
