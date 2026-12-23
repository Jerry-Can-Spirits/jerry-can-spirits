import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import SectionHeading from '@/components/SectionHeading'
import StructuredData from '@/components/StructuredData'
import FAQAccordion, { type FAQAccordionItem } from '@/components/FAQAccordion'
import TeamMeetRow from '@/components/TeamMeetRow'
import { OG_IMAGE } from '@/lib/og'
import { ORG_REF } from '@/lib/jsonLd'

const PHOTO = 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/01a0093c-e7df-4325-8bf0-e2db3f34d300/public'
// A square head-and-shoulders crop of the same portrait, cut by Cloudflare
// Images (trim=top;right;bottom;left in source pixels, 2160x3840).
const HEADSHOT = 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/01a0093c-e7df-4325-8bf0-e2db3f34d300/trim=400;0;1280;0,width=800'

// His answers to the Armed Forces Champion question set (23 Dec 2026), in his
// words, tidied for sentence structure only (Danny agreed, 23 Dec).
const askDanny: { group: string; items: FAQAccordionItem[] }[] = [
  {
    group: 'The forces community',
    items: [
      {
        question: 'What does the forces community get from a brand like ours that it doesn’t get elsewhere?',
        answer:
          'Transparency. We know who we are, what we can give and the best way to give it, and I feel that builds a kind of trust with our customers that you rarely see.',
      },
      {
        question: 'What do veterans most often tell you they miss about service?',
        answer: 'The friendships, 100%.',
      },
      {
        question: 'What should someone do if a veteran they know is struggling?',
        answer:
          'Reach out. There are a lot of charities, social media pages and support networks out there. It just takes a bit of a push, and a touch of humility to say, “Yes, I do need a hand here.” It doesn’t make you any less of a person to admit that.',
      },
      {
        question: 'What’s one thing civilians get wrong about people who’ve served?',
        answer: 'That we’re all a bunch of mad, alcoholic “lads” who are only interested in drinking and fighting.',
      },
    ],
  },
  {
    group: 'Giving and challenges',
    items: [
      {
        question: 'We give 5% of profits to Combat Stress. Why does that work matter to you?',
        answer: 'It’s key. It shows we want to give back whenever we can, even when it comes out of our own pockets.',
      },
      {
        question: 'You took on the Army Benevolent Fund’s 457 Challenge for us in October. What was it like, and what kept you going?',
        answer:
          'Honestly, that one was deceptive. Looking at the workout on paper, I thought it would be a breeze, even for an out-of-shape civvy. Getting into it was much harder. What kept me going? Obviously, the reward of a Jerry Can at the end. Nah, it was the fact that people had given, and trusted me to get it done. That’s what kept me in it.',
      },
      {
        question: 'What’s the toughest event you’ve ever done?',
        answer:
          'Probably the Severn Bridge 10K in 2023. It’s not the longest distance, and I’ve run other 10Ks quicker since, but I hadn’t really been looking after myself. Getting myself back to the point where I could finish it was big.',
      },
    ],
  },
  {
    group: 'The drinks',
    items: [
      {
        question: 'What did you drink in the mess, and has your taste changed since?',
        answer:
          'At the dizzying height of Lance Corporal, I rarely got to go to the mess. My usual was Jack Daniel’s and Coke, and I’ve since moved away from that to spiced rum.',
      },
      {
        question: 'What’s the right drink for a reunion?',
        answer: 'Bias aside, Jerry Can. Just something that celebrates the time together and brings people together.',
      },
      {
        question: 'How do you take Expedition Spiced Rum?',
        answer: 'Personally, with Coke.',
      },
    ],
  },
  {
    group: 'The person',
    items: [
      {
        question: 'What’s the best advice you ever got from someone senior?',
        answer:
          '“Don’t stand in your own way.” I’ve often got stuck in my own head, wondering whether I can actually finish something I’ve planned. That advice was to push those thoughts away.',
      },
      {
        question: 'What does a good day look like for you now?',
        answer: 'Waking up in my own home, knowing that I, my family and my friends are all taken care of and comfortable.',
      },
      {
        question: 'If you could raise a glass to one person, who would it be?',
        answer:
          'The rest of this community. Honestly, you folk reading this, and the team who made all this happen. In fact, I might just go and do that now.',
      },
    ],
  },
]

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Danny Hughes',
  jobTitle: 'Armed Forces Champion',
  url: 'https://jerrycanspirits.co.uk/about/team/danny-hughes/',
  image: PHOTO,
  description: 'Royal Signals veteran and Armed Forces Champion at Jerry Can Spirits.',
  worksFor: ORG_REF,
  alumniOf: {
    '@type': 'Organization',
    name: 'Royal Corps of Signals, British Army',
  },
}

const DESCRIPTION =
  'Danny Hughes, Royal Signals veteran and Armed Forces Champion at Jerry Can Spirits, on the forces community, the 457 Challenge and the right drink for a reunion.'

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

          <SectionHeading as="h1" eyebrow="Armed Forces Champion">
            Danny Hughes
          </SectionHeading>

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
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Based</p>
                    <p className="text-parchment-200">Worcester</p>
                  </div>
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Service</p>
                    <p className="text-parchment-200">Royal Signals</p>
                    <p className="text-parchment-300 text-xs">2012 - 2018 (6 years)</p>
                  </div>
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Rank</p>
                    <p className="text-parchment-200">Lance Corporal</p>
                  </div>
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Postings</p>
                    <p className="text-parchment-200">16th Signal Regiment, 2013 - 2016</p>
                    <p className="text-parchment-200">Tactical Radio Cell, RAF Akrotiri, 2016 - 2018</p>
                  </div>
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Favourite Spirit</p>
                    <p className="text-parchment-200">Spiced rum</p>
                  </div>
                  <div>
                    <p className="text-gold-400 font-semibold mb-1">Signature Cocktail</p>
                    <p className="text-parchment-200">
                      <Link href="/field-manual/cocktails/mojito/" className="hover:text-gold-300 underline decoration-gold-500/40 hover:decoration-gold-400 transition-colors">Mojito</Link>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-linear-to-br from-gold-500/10 to-gold-600/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
                <p className="text-gold-300 font-semibold text-sm mb-1">Did You Know?</p>
                <p className="text-parchment-300 text-sm">Danny is a black belt in karate.</p>
              </div>
            </div>

            {/* Right column: his story and Ask Danny, in his words */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gold-500/20 space-y-5">
                <h2 className="text-2xl font-serif font-bold text-white">My Story</h2>
                <p className="text-parchment-200 leading-relaxed">
                  I joined up in 2012, and although I only served until 2018, I learnt a lot about myself, along with a whole new trade that has put me where I am today in my day job. The Army taught me key skills in IT and communications, which I used as a springboard to get where I wanted to be. It also taught me valuable lessons in friendship, community and camaraderie.
                </p>
                <p className="text-parchment-200 leading-relaxed">
                  After leaving, I joined an aerospace company as a field engineer and, ironically, spent more time in different places around the world than I did in the Army. I left in 2023 and moved into IT infrastructure engineering, and I’ve recently started a new role as a consultant in the same field.
                </p>
              </div>

              {/* Ask Danny: closed by default, as on Dan's and Josh's pages. */}
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-6">Ask Danny</h2>
                <div className="space-y-6">
                  {askDanny.map((section) => (
                    <div key={section.group}>
                      <p className="text-gold-300 text-sm font-semibold uppercase tracking-widest mb-3">{section.group}</p>
                      <FAQAccordion items={section.items} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why he took the role, on its own */}
      <section className="band-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <figure className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-8 sm:p-10 border border-gold-500/20 text-center">
            <blockquote className="text-xl sm:text-2xl font-serif text-white leading-relaxed">
              “I took this role on because I still feel a great deal of pride in the Armed Forces. Being able to give back to a community that made me who I am today is a great feeling.”
            </blockquote>
            <figcaption className="mt-6 text-sm uppercase tracking-widest text-gold-300 font-semibold">
              Danny Hughes, Armed Forces Champion
            </figcaption>
          </figure>
        </div>
      </section>

      <TeamMeetRow current="danny-hughes" />
    </div>
  )
}
