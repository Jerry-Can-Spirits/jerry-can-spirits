import type { Metadata } from 'next'
import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Your answer has reached Jerry Can Spirits. There is nothing more to fill in.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/thanks/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Thank You | Jerry Can Spirits®',
    description: 'Your answer has reached Jerry Can Spirits. There is nothing more to fill in.',
    url: 'https://jerrycanspirits.co.uk/thanks/',
  },
}

export default function ThanksPage() {
  return (
    <main>
      <section className="band-dark pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" intro="We have your answer.">
            Thank You
          </SectionHeading>
        </div>
      </section>

      <section className="band-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-xl p-8 border border-gold-500/20 space-y-6">
            <p className="text-parchment-200 leading-relaxed">
              There is nothing more to fill in. Every answer is read.
            </p>
            <Link
              href="/field-manual/"
              className="inline-block px-8 py-3 bg-gold-500 text-jerry-green-900 font-semibold rounded-lg hover:bg-gold-400 transition-colors"
            >
              Open the Field Manual
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
