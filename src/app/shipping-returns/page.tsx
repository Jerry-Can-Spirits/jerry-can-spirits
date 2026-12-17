import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { FREE_SHIPPING_THRESHOLD_GBP, STANDARD_SHIPPING_LABEL } from '@/lib/pricing'
import { DELIVERY_PROMISE_SENTENCE } from '@/lib/delivery'
import ChristmasCutoffLine from '@/components/ChristmasCutoffLine'
import HolidayDispatchTable from '@/components/HolidayDispatchTable'
import StructuredData from '@/components/StructuredData'
import SectionHeading from '@/components/SectionHeading'
import { OG_IMAGE } from '@/lib/og'

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Jerry Can Spirits shipping information, delivery details, and returns policy for UK orders. Age verification required for all alcohol deliveries.",
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/shipping-returns/',
  },
  openGraph: {
    title: 'Shipping & Returns | Jerry Can Spirits®',
    description: 'Shipping information, delivery details, and returns policy for UK orders. Age verification required for all alcohol deliveries.',
    url: 'https://jerrycanspirits.co.uk/shipping-returns/',
    siteName: 'Jerry Can Spirits®',
    locale: 'en_GB',
    type: 'website',
    images: OG_IMAGE,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ShippingReturns() {
  const lastUpdated = '13 December 2026'

  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does shipping cost for Jerry Can Spirits?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Standard shipping costs ${STANDARD_SHIPPING_LABEL}. Orders over £${FREE_SHIPPING_THRESHOLD_GBP} qualify for free shipping. We currently ship throughout the United Kingdom.`
        }
      },
      {
        "@type": "Question",
        "name": "Do you ship internationally?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We currently only ship within the United Kingdom. We're working on expanding our delivery network - join our mailing list to be notified when we ship to your country."
        }
      },
      {
        "@type": "Question",
        "name": "Can I return alcohol products?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. If you change your mind you can cancel within 14 days of delivery and return unopened bottles, with return postage at your own expense. If an item is faulty, damaged or wrong, you can reject it for a full refund within 30 days of delivery, opened or not, and we pay the return cost."
        }
      },
      {
        "@type": "Question",
        "name": "How long do refunds take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Once we receive your returned items, refunds are processed within 5-7 business days, and in any case within 14 days. Credit/debit cards take 3-5 business days, PayPal takes 1-2 business days, and bank transfers take 3-5 business days to appear."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if my package is damaged or lost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Contact us immediately at support@jerrycanspirits.co.uk with your order number and photos of any damage. We'll arrange a replacement or full refund for damaged or lost shipments."
        }
      }
    ]
  }

  return (
    <div>
      <StructuredData data={faqSchema} id="shipping-faq-schema" />

      {/* Header */}
      <section className="band-dark pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Shipping & Returns' },
            ]}
            className="mb-8"
          />
          <SectionHeading as="h1" eyebrow="Legal">
            Shipping & Returns
          </SectionHeading>
          <p className="text-parchment-300 text-sm text-center">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="band-light py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                UK Shipping
              </h2>
              <p className="text-white mb-4 leading-relaxed">
                We currently ship throughout the United Kingdom. {DELIVERY_PROMISE_SENTENCE}
              </p>
              {/* The Christmas last order date, December only (lib/delivery.ts). */}
              <ChristmasCutoffLine surface="shipping" className="text-gold-300 font-semibold mb-4 leading-relaxed" />
              {/* Christmas and other closures, in season only (lib/delivery.ts). */}
              <HolidayDispatchTable />

              <h3 className="text-xl font-serif font-semibold text-gold-300 mt-6 mb-3">
                Shipping Rates
              </h3>
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <ul className="list-disc list-inside text-white space-y-2">
                  <li><strong className="text-gold-300">Standard Shipping</strong>: {STANDARD_SHIPPING_LABEL}</li>
                  <li><strong className="text-gold-300">Free shipping</strong> on orders over £{FREE_SHIPPING_THRESHOLD_GBP}</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="band-dark py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Age Verification
              </h2>
              <div className="bg-red-900 rounded-lg p-6 border border-red-600/30 mb-4">
                <div className="flex items-center gap-3 mb-2">
                  {/* Portman Group 18+ symbol, reversed-out version for the dark panel. Licensed artwork, hosted with the other logos. */}
                  <Image
                    src="https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/a62441f1-45f0-4d95-a7c1-ad38802a6e00/public"
                    alt="18+"
                    width={40}
                    height={40}
                    className="w-10 h-10 shrink-0"
                  />
                  <h3 className="text-lg font-semibold text-[#fecaca]">Important: 18 or over only</h3>
                </div>
                <p className="text-[#fee2e2]">
                  You must be 18 or over to order alcohol from us, and so must the person who receives it.
                  We may ask for proof of age at any time and cancel an order without it.
                </p>
              </div>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                International Shipping
              </h2>
              <p className="text-white mb-4">
                We currently do not ship internationally. We're working on expanding our delivery network - 
                join our mailing list to be notified when we ship to your country.
              </p>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Damaged or Lost Shipments
              </h2>
              <p className="text-white mb-4">
                If your order arrives damaged or doesn't arrive at all, please contact us immediately at{' '}
                <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                  support@jerrycanspirits.co.uk
                </a>{' '}
                with your order number and photos of any damage.
              </p>
            </section>
          </div>
        </div>
      </section>

      <section className="band-light py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Returns Policy
              </h2>
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h3 className="text-lg font-semibold text-white mb-3">If you change your mind</h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li>You can cancel an order for any reason up to 14 days after the day it is delivered</li>
                  <li>Tell us by email at support@jerrycanspirits.co.uk, or use the cancellation form below. We will reply with the return address</li>
                  <li>You then have 14 days from the day you tell us to send the items back. Return postage is at your own expense</li>
                  <li>We refund the price you paid and the standard delivery charge</li>
                  <li>This right does not cover a bottle that has been opened</li>
                </ul>

                <h3 className="text-lg font-semibold text-white mb-3">If an item is faulty, damaged or wrong</h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li>Contact us with your order number. A photo of the problem helps us put it right quickly</li>
                  <li>Within 30 days of delivery you can reject the item for a full refund</li>
                  <li>After 30 days you are entitled to a replacement, and to a refund or a price reduction if a replacement is not possible</li>
                  <li>We pay the cost of sending the item back</li>
                  <li>These rights apply to a bottle you have opened, where opening it is how the fault was found</li>
                </ul>

                <h3 className="text-lg font-semibold text-white mb-3">Not covered</h3>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li>Damage caused after delivery</li>
                </ul>
              </div>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Refunds
              </h2>
              <div className="space-y-4">
                <p className="text-white">
                  Refunds go to the original payment method within 5-7 business days of our receiving the
                  returned items, and in any case within 14 days.
                </p>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <h3 className="text-lg font-semibold text-white mb-3">Refund Timeline:</h3>
                  <ul className="list-disc list-inside text-white space-y-1">
                    <li><strong className="text-gold-300">Credit/Debit Cards:</strong> 3-5 business days</li>
                    <li><strong className="text-gold-300">PayPal:</strong> 1-2 business days</li>
                    <li><strong className="text-gold-300">Bank Transfer:</strong> 3-5 business days</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="band-dark py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <section id="cancellation-form" className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Cancellation Form
              </h2>
              <p className="text-white mb-4">
                You can use this form to cancel an order within 14 days of delivery. You do not have to use it:
                any clear statement that you want to cancel will do. Copy it into an email to{' '}
                <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                  support@jerrycanspirits.co.uk
                </a>
                .
              </p>
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20 text-white space-y-2">
                <p>To: Jerry Can Spirits Ltd, 167-169 Great Portland Street, London, W1W 5PF, support@jerrycanspirits.co.uk</p>
                <p>I give notice that I cancel my contract of sale of the following goods:</p>
                <p>Order number:</p>
                <p>Ordered on:</p>
                <p>Received on:</p>
                <p>Name:</p>
                <p>Address:</p>
                <p>Date:</p>
              </div>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Exchange Policy
              </h2>
              <p className="text-white mb-4">
                We currently do not offer direct exchanges. If you need a different product, please follow 
                the return process for eligible items and place a new order for your preferred product.
              </p>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Contact Us
              </h2>
              <p className="text-white mb-4">
                Have questions about shipping or returns? We're here to help:
              </p>
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <div className="space-y-2">
                  <p className="text-white">
                    <strong className="text-gold-300">Email:</strong>{' '}
                    <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                      support@jerrycanspirits.co.uk
                    </a>
                  </p>
                  <p className="text-white">
                    <strong className="text-gold-300">Contact:</strong>{' '}
                    <a href="/contact/" className="text-gold-300 hover:text-gold-200 underline">
                      jerrycanspirits.co.uk/contact
                    </a>
                  </p>
                  <p className="text-white">
                    <strong className="text-gold-300">Response Time:</strong> Within 24 hours during business days
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* FAQ Section */}
          <div className="mt-12">
            <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-8 border border-gold-500/20">
              <h2 className="text-3xl font-serif font-bold text-white mb-2 text-center">
                Frequently Asked Questions
              </h2>
              <p className="text-parchment-400 mb-8 text-center">
                Quick answers about shipping and returns
              </p>

              <div className="space-y-6 max-w-3xl mx-auto">
                <div className="border-b border-gold-500/10 pb-6">
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">How much does shipping cost?</h3>
                  <p className="text-parchment-200 leading-relaxed">
                    Standard shipping costs {STANDARD_SHIPPING_LABEL}. Orders over £{FREE_SHIPPING_THRESHOLD_GBP} qualify for free shipping. We currently ship throughout the United Kingdom.
                  </p>
                </div>

                <div className="border-b border-gold-500/10 pb-6">
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">Do you ship internationally?</h3>
                  <p className="text-parchment-200 leading-relaxed">
                    We currently only ship within the United Kingdom. We&apos;re working on expanding our delivery network – <Link href="/first-pour/" className="text-gold-400 hover:text-gold-300 underline">join our mailing list</Link> to be notified when we ship to your country.
                  </p>
                </div>

                <div className="border-b border-gold-500/10 pb-6">
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">Can I return alcohol products?</h3>
                  <p className="text-parchment-200 leading-relaxed">
                    Yes. If you change your mind you can cancel within 14 days of delivery and return unopened bottles, with return postage at your own expense. If an item is faulty, damaged or wrong, you can reject it for a full refund within 30 days of delivery, opened or not, and we pay the return cost.
                  </p>
                </div>

                <div className="border-b border-gold-500/10 pb-6">
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">How long do refunds take?</h3>
                  <p className="text-parchment-200 leading-relaxed">
                    Once we receive your returned items, refunds are processed within 5-7 business days, and in any case within 14 days. Credit/debit cards take 3-5 business days, PayPal takes 1-2 business days, and bank transfers take 3-5 business days to appear.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">What happens if my package is damaged or lost?</h3>
                  <p className="text-parchment-200 leading-relaxed">
                    Contact us immediately at <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-400 hover:text-gold-300 underline">support@jerrycanspirits.co.uk</a> with your order number and photos of any damage. We&apos;ll arrange a replacement or full refund for damaged or lost shipments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 p-8 bg-jerry-green-800/40 backdrop-blur-sm rounded-xl border border-gold-500/20 text-center">
            <p className="text-parchment-300 text-sm mb-4">
              <strong className="text-gold-300">
                This shipping and returns policy was last updated on {lastUpdated}.
              </strong>
            </p>
            <p className="text-parchment-400 text-xs">
              This policy applies to all orders placed on jerrycanspirits.co.uk and does not affect your statutory rights.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}