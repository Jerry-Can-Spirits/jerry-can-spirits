import type { Metadata } from 'next'
import TradeEnquiryForm from '@/components/TradeEnquiryForm'
import ScrollRow from '@/components/ScrollRow'
import SectionHeading from '@/components/SectionHeading'
import StructuredData from '@/components/StructuredData'
import { baseOpenGraph } from '@/lib/og'
import { DELIVERY_WINDOW_LABEL, DISPATCH_CUTOFF_LABEL } from '@/lib/delivery'
import { FREE_SHIPPING_THRESHOLD_LABEL } from '@/lib/pricing'

// The first screen answers the questions a bar manager asks first, without
// publishing the trade price: on 5 Oct 2026 Dan took the figures off the
// public page, where customers and competitors read them too. Prices are sent
// on request and shown in full in the trade portal (resources: Trade Pricing,
// Serve Economics) once an account is open.

export const metadata: Metadata = {
  title: 'Stock Expedition Spiced Rum | Trade',
  description: 'Trade pricing, serve economics and partnership information for bars, restaurants and hotels. Enquire to stock Expedition Spiced Rum.',
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/trade/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Stock Expedition Spiced Rum | Trade Enquiries | Jerry Can Spirits®',
    description: 'Trade pricing, serve economics and partnership information for bars, restaurants and hotels. Enquire to stock Expedition Spiced Rum.',
    url: 'https://jerrycanspirits.co.uk/trade/',
  },
}

const tradeSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Trade enquiries, Jerry Can Spirits',
  description: 'Trade pricing and partnership information for bars, restaurants and hotels stocking Expedition Spiced Rum.',
  url: 'https://jerrycanspirits.co.uk/trade/',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jerrycanspirits.co.uk/' },
      { '@type': 'ListItem', position: 2, name: 'Trade', item: 'https://jerrycanspirits.co.uk/trade/' },
    ],
  },
}

export default function TradePage() {

  return (
    <div>
      <StructuredData data={tradeSchema} id="trade-page-schema" />

      {/* ── Section 1: Hero, with the numbers a bar manager asks for first ── */}
      <section className="band-dark pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Trade"
            intro="Expedition Spiced Rum is the first expression from a British spirits house: a Caribbean rum base, seven real spices, two natural sweeteners and bourbon oak. We give you the serve, the line for your menu and the numbers behind it. Then we show your team how to make it."
          >
            A named serve for your menu, and a founder behind the bottle
          </SectionHeading>

          <div className="max-w-2xl mx-auto mt-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Trade pricing', value: 'On request', note: 'ask through the form below; we reply within two working days' },
                { label: 'By the case', value: '6 bottles', note: '700ml, 40% ABV, single bottles too' },
                { label: 'Delivery', value: DELIVERY_WINDOW_LABEL, note: `order by ${DISPATCH_CUTOFF_LABEL} for same-day dispatch, free over ${FREE_SHIPPING_THRESHOLD_LABEL}` },
              ].map((stat) => (
                <div key={stat.label} className="bg-jerry-green-800/40 border border-gold-500/30 rounded-xl p-5">
                  <p className="text-parchment-500 text-xs uppercase tracking-widest mb-2">{stat.label}</p>
                  <p className="text-white text-2xl font-serif font-bold mb-1">{stat.value}</p>
                  <p className="text-parchment-400 text-xs">{stat.note}</p>
                </div>
              ))}
            </div>
            <p className="text-parchment-400 text-sm mt-4 text-center">
              Your prices sit in the trade portal once your account is open, with the serve costs worked out. Pro forma on a first order. Volume pricing by quote.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 2: The conversation, before the case for it. A bar manager
          who already wants to talk should not scroll four screens to the form
          (Audit B, 3 Oct 2026). ── */}
      <section className="band-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading intro="Fill in the form and we will come back to you within two working days. No pressure, no sales call. Just a straightforward conversation about whether this is a good fit.">
            Start the conversation
          </SectionHeading>
          <div className="max-w-2xl mx-auto">
            <TradeEnquiryForm />
          </div>
        </div>
      </section>

      {/* ── Section 3: Why It Works Behind the Bar ── */}
      <section className="band-dark py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading>
            Why it works behind the bar
          </SectionHeading>
          <ScrollRow
            ariaLabel="Why it works behind the bar"
            cols="md:grid-cols-3"
            items={[
              <div key="story" className="h-full">
                <h3 className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  A story worth telling
                </h3>
                <p className="text-parchment-300 text-sm leading-relaxed">
                  Veteran-founded. British. No artificial flavourings, no shortcuts, no hidden investors. Customers ask questions about what they are drinking. This is a conversation your staff can have.
                </p>
              </div>,
              <div key="mixing" className="h-full">
                <h3 className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  Built for mixing and sipping
                </h3>
                <p className="text-parchment-300 text-sm leading-relaxed">
                  Vanilla, cinnamon, allspice, orange peel, ginger, cassia, agave, bourbon oak. Complex enough to stand alone. Structured enough to anchor a cocktail menu. 40% ABV. IWSC 2026: Bronze for the rum, Silver for the serve with Franklin and Sons cola. Judged, not claimed.
                </p>
              </div>,
              <div key="charities" className="h-full">
                <h3 className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  5% to Combat Stress
                </h3>
                <p className="text-parchment-300 text-sm leading-relaxed">
                  Every bottle sold contributes to veterans&apos; causes. Something your customers can feel good about ordering, and something worth putting on a menu card.
                </p>
              </div>,
            ]}
          />
        </div>
      </section>

      {/* ── Section 4: What You're Working With ── */}
      <section className="band-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading intro="Here is the honest maths. Not a sales case. Just the numbers.">
            What you are working with
          </SectionHeading>
          <ScrollRow
            ariaLabel="The serve numbers"
            cols="md:grid-cols-2 lg:grid-cols-4"
            items={[
              { label: 'Bottle size', value: '700ml', note: '40% ABV' },
              { label: 'Serves per bottle', value: '~28', note: 'at 25ml standard measure' },
              { label: 'Serves per case', value: '~168', note: '6 bottles per case' },
              { label: 'Spirit revenue per case', value: '£840–£1,344', note: 'at £5–£8 per 25ml serve' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="h-full bg-jerry-green-800/20 border border-gold-500/20 rounded-xl p-6"
              >
                <p className="text-parchment-500 text-xs uppercase tracking-widest mb-2">{stat.label}</p>
                <p className="text-white text-2xl font-serif font-bold mb-1">{stat.value}</p>
                <p className="text-parchment-500 text-xs">{stat.note}</p>
              </div>
            ))}
          />
          <p className="text-parchment-500 text-xs mt-8 max-w-2xl mx-auto">
            Spirit revenue only, based on a straight 25ml serve at realistic UK bar pricing. Many venues build Expedition Spiced Rum into cocktails, which typically command higher serve prices. We have not factored in recipe costs for mixers, juice, or garnish, as those are yours to manage.
          </p>
        </div>
      </section>

      {/* ── Section 5: What you get from us. Replaces "What works well for both
          sides" (16 Dec 2026), which said the same in prose and limited visits
          to local venues; visits now go anywhere, planned in advance. ── */}
      <section className="band-dark py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading intro="We do not send bottles out to sit on a back shelf. When it works, it works because both sides are invested in it.">
            What you get from us
          </SectionHeading>
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-parchment-300 text-sm leading-relaxed">
              <span className="text-white font-semibold">The serves.</span> Five house serves, from a 30-second cola to a stirred Old Standard, each with its build, its timing and where it sits on your bar.
            </p>
            <p className="text-parchment-300 text-sm leading-relaxed">
              <span className="text-white font-semibold">The line for your menu.</span> Each serve comes with a menu line written for you, naming the rum. Guests order what the menu names.
            </p>
            <p className="text-parchment-300 text-sm leading-relaxed">
              <span className="text-white font-semibold">The numbers.</span> Every serve costed at your own trade price, with the gross profit at £8 to £11, and a seasonal twist priced to earn more than the classic.
            </p>
            <p className="text-parchment-300 text-sm leading-relaxed">
              <span className="text-white font-semibold">The posters.</span> Menus, serve posters with a box for your price, and the Built By Veterans bar card, ready to print.
            </p>
            <p className="text-parchment-300 text-sm leading-relaxed">
              <span className="text-white font-semibold">Your team.</span> A short session on the serves for the people behind your bar.
            </p>
          </div>

          {/* ── Pour IQ: one-line mention only (separate company). ── */}
          <p className="text-parchment-400 text-sm leading-relaxed mt-12 max-w-2xl mx-auto">
            Pour IQ, menu and cost engineering for independent venues, is built by our founders:{' '}
            <a
              href="https://pour-iq.co.uk"
              className="text-gold-300 hover:text-gold-400 transition-colors border-b border-gold-500/30 hover:border-gold-400"
            >
              pour-iq.co.uk
            </a>
          </p>
        </div>
      </section>

      {/* ── Trade paths: Apply (new) and Order (existing) ── */}
      <section className="band-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-jerry-green-800/40 border border-gold-500/30 rounded-xl p-8">
              <h2 className="text-xl font-serif font-bold text-white mb-2">
                Stock Expedition Spiced Rum
              </h2>
              <p className="text-parchment-400 text-sm mb-6">
                Apply for a trade account. We review and respond within three working days.
              </p>
              <a
                href="/trade/apply/"
                className="inline-flex items-center px-6 py-3 bg-gold-500 text-jerry-green-900 font-bold rounded-lg hover:bg-gold-400 transition-colors text-sm"
              >
                Apply for a trade account
              </a>
            </div>
            <div className="bg-jerry-green-800/20 border border-gold-500/20 rounded-xl p-8">
              <h2 className="text-xl font-serif font-bold text-white mb-2">
                Already a trade customer?
              </h2>
              <p className="text-parchment-400 text-sm mb-6">
                Sign in to access the order portal and any additional services on your account.
              </p>
              <a
                href="/trade/login/"
                className="inline-flex items-center px-6 py-3 bg-gold-500 text-jerry-green-900 font-bold rounded-lg hover:bg-gold-400 transition-colors text-sm"
              >
                Sign in
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
