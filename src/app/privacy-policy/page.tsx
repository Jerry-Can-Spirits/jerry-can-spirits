import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'
import { ORG_REF } from '@/lib/jsonLd'

// WebPage schema for privacy policy
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Privacy Policy',
  description: 'Learn how Jerry Can Spirits collects, uses, and protects your personal data. GDPR compliant privacy policy covering cookies, marketing, and your data rights.',
  url: 'https://jerrycanspirits.co.uk/privacy-policy/',
  publisher: ORG_REF,
  inLanguage: 'en-GB',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Jerry Can Spirits',
    url: 'https://jerrycanspirits.co.uk',
  },
}

export const metadata: Metadata = {
  title: "Privacy Policy: What We Collect and Why",
  description: "Learn how Jerry Can Spirits collects, uses, and protects your personal data. GDPR compliant privacy policy covering cookies, marketing, and your data rights.",
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/privacy-policy/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Privacy Policy | Jerry Can Spirits®',
    description: 'Learn how Jerry Can Spirits collects, uses, and protects your personal data. GDPR compliant privacy policy covering cookies, marketing, and your data rights.',
    url: 'https://jerrycanspirits.co.uk/privacy-policy/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPolicy() {
  const lastUpdated = new Date('2026-12-13').toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <>
      <StructuredData data={webPageSchema} id="privacy-policy-webpage-schema" />
      <main>
        {/* Header */}
        <section className="band-dark pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading as="h1" eyebrow="Legal">
              Privacy Policy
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
                  1. Introduction
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  Jerry Can Spirits Ltd ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we look after your personal data when you visit our website and tells you about your privacy rights and how the law protects you.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  2. Data Controller
                </h2>
                <p className="text-gold-300 font-semibold mb-2">Jerry Can Spirits Ltd</p>
                  <p className="text-gold-300 font-semibold mb-2">Company number 16618770, registered in England and Wales</p>
                  <p className="text-gold-300 font-semibold mb-2">Registered office: 167-169 Great Portland Street, London, W1W 5PF</p>
                <p className="text-white mb-2">
                  Email: <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">support@jerrycanspirits.co.uk</a>
                </p>
                <p className="text-white">
                  We are the controller and responsible for your personal data (collectively referred to as "Jerry Can Spirits," "we," "us," or "our" in this privacy policy).
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  3. Information We Collect
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  3.1 Information You Give Us
                </h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li><strong className="text-gold-300">Newsletter Signup:</strong> Email address, name (optional), marketing preferences</li>
                  <li><strong className="text-gold-300">Contact Forms:</strong> Name, email address, message content</li>
                  <li><strong className="text-gold-300">Orders:</strong> Name, email address, delivery and billing address, phone number if you give one, and what you ordered. Payment is taken by Shopify; we never see or store card details</li>
                  <li><strong className="text-gold-300">Back in Stock Alerts:</strong> Email address and the product you asked about, used once to tell you it has returned</li>
                  <li><strong className="text-gold-300">Age Verification:</strong> Confirmation that you are of legal drinking age in your region</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  3.2 The Expedition Log
                </h3>
                <p className="text-white mb-3 leading-relaxed">
                  The Expedition Log is a map of where Batch 001 bottles have been delivered, by town and postcode district in the UK and by town and country elsewhere (for example FY1, Blackpool, or Brussels, Belgium). For each order we keep the country, the postcode district for UK orders, the town, the number of bottles, the order date and the Shopify order reference, so the record can be corrected if an order is cancelled or refunded. We do not publish or store names, street addresses, full postcodes or email addresses for this purpose. The lawful basis is our legitimate interest in showing where the batch has gone. The record is kept for as long as the map is published. If you would rather your order did not appear, email{' '}
                  <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">support@jerrycanspirits.co.uk</a> and we will remove it within 7 days.
                </p>
                <p className="text-white mb-3 leading-relaxed">
                  The map is drawn by Mapbox, which loads only with your consent to analytics cookies. Mapbox&apos;s privacy policy is available at{' '}
                  <a href="https://www.mapbox.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-gold-300 hover:text-gold-200 underline">mapbox.com/legal/privacy</a>.
                </p>
                <p className="text-white leading-relaxed">
                  Until 17 October 2026 the Expedition Log also carried an opt-in registry of names, locations and bottle numbers. Those entries are no longer published and have been deleted.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  3.3 Information We Collect Automatically
                </h3>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li><strong className="text-gold-300">Technical Data:</strong> IP address, browser type, device information, operating system</li>
                  <li><strong className="text-gold-300">Usage Data:</strong> Pages visited, time spent, click patterns, referral sources</li>
                  <li><strong className="text-gold-300">Cookies:</strong> Session cookies, preference cookies, analytics cookies (with consent)</li>
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section className="band-dark py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  3.4 Trade account applications
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  If you apply for a trade account, we collect information about your business, premises licensing, primary contact, and one director or owner. This includes a copy of your premises licence and photo identification of a director or owner.
                </p>
                <p className="text-white mb-4 leading-relaxed">
                  <strong className="text-gold-300">Lawful basis.</strong> We process this data to meet our legal obligations under HMRC&rsquo;s Alcohol Wholesaler Registration Scheme (AWRS) due diligence requirements, and our legitimate interest in verifying the businesses we trade with.
                </p>
                <p className="text-white mb-4 leading-relaxed">
                  <strong className="text-gold-300">Retention.</strong> Photo identification and premises licence copies are deleted from our systems 30 days after submission. Application details and verification records are retained for the life of the trade account and for six years after closure, in line with HMRC record-keeping requirements.
                </p>
                <p className="text-white mb-4 leading-relaxed">
                  <strong className="text-gold-300">Recipients.</strong> This data is accessible only to Jerry Can Spirits directors. It is stored in Cloudflare R2 (United Kingdom and European Union regions) and Cloudflare D1, and a record of each application is kept in our Microsoft 365 account. To verify a business we look up its company number at Companies House and its postcode with postcodes.io.
                </p>
                <p className="text-white leading-relaxed">
                  <strong className="text-gold-300">Your rights.</strong> You can request access, correction, or deletion of your data by emailing <a href="mailto:hello@jerrycanspirits.co.uk" className="text-gold-300 underline hover:text-gold-200">hello@jerrycanspirits.co.uk</a>. Deletion requests for active trade accounts will close the account.
                </p>
              </section>

              {/* Pour IQ is a separate product with its own privacy policy, which
                  is the authoritative one for platform data. This section is a
                  signpost only: duplicating the disclosures here lets the two
                  drift apart, and the Pour IQ policy is the more complete of the
                  two. JCS Ltd remains the data controller named there. */}
              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  3.5 Pour IQ®
                </h2>
                <p className="text-white leading-relaxed">
                  If your venue holds a Pour IQ licence, that processing is covered by the Pour IQ privacy policy at <a href="https://pour-iq.co.uk/privacy-policy" className="text-gold-300 underline hover:text-gold-200">pour-iq.co.uk/privacy-policy</a>, which is the authoritative record for platform data.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  4. How We Use Your Information
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  4.1 Legal Basis for Processing
                </h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li><strong className="text-gold-300">Consent:</strong> Marketing communications, analytics cookies, optional data collection</li>
                  <li><strong className="text-gold-300">Legitimate Interest:</strong> Website functionality, security, essential analytics</li>
                  <li><strong className="text-gold-300">Legal Obligation:</strong> Age verification for alcohol-related content</li>
                  <li><strong className="text-gold-300">Contract Performance:</strong> Order processing, payment, delivery and customer service for orders you place</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  4.2 Purposes
                </h3>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li>Send you marketing communications about our products (with consent)</li>
                  <li>Provide and improve our website functionality</li>
                  <li>Comply with legal requirements (age verification)</li>
                  <li>Analyze website usage to improve user experience</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Detect and prevent fraud and security threats</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  4.3 Where We Ask for Marketing Consent
                </h3>
                <p className="text-white mb-3 leading-relaxed">
                  We send marketing email only to people who have asked for it. There are four places you can do that, and in each one the choice is yours to make:
                </p>
                <ul className="list-disc list-inside text-white space-y-2 mb-3">
                  <li><strong className="text-gold-300">Email sign-up forms:</strong> you enter your email address and tick the consent box</li>
                  <li><strong className="text-gold-300">The Advance Party form:</strong> you enter your email address and tick the consent box to join the first-call list</li>
                  <li><strong className="text-gold-300">Checkout:</strong> a marketing box you can tick when you order. It is not ticked for you</li>
                  <li><strong className="text-gold-300">Trade application:</strong> an optional box for trade news</li>
                </ul>
                <p className="text-white leading-relaxed">
                  Placing an order, sending an enquiry or asking for a back in stock alert does not add you to marketing. Order confirmations, delivery updates and replies to your messages are service emails, sent because you ordered or asked. Every marketing email carries an unsubscribe link, and you can also email{' '}
                  <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">support@jerrycanspirits.co.uk</a> to be removed.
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
                  5. Cookies and Tracking
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.1 Cookie Categories
                </h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li><strong className="text-gold-300">Necessary Cookies:</strong> Essential for website functionality and age verification (no consent required)</li>
                  <li><strong className="text-gold-300">Analytics Cookies:</strong> Google Analytics, Ahrefs Analytics, Metricool and Mapbox for usage statistics and maps (requires consent)</li>
                  <li><strong className="text-gold-300">Marketing Cookies:</strong> Meta Pixel, Google Ads, Klaviyo and the Google customer reviews badge for advertising, conversion tracking and email marketing (requires consent)</li>
                  <li><strong className="text-gold-300">Third-Party Cookies:</strong> Trustpilot for customer reviews (requires consent), Cookiebot for consent management</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.2 Cookie Management
                </h3>
                <p className="text-white">
                  Your cookie preferences are managed through Cookiebot. You can review or change your preferences at any time using the Cookiebot icon on any page or the "Cookie Preferences" link in the website footer. You can also control cookies through your browser settings. For detailed information, see our{' '}
                  <a href="/cookie-policy/" className="text-gold-300 hover:text-gold-200 underline">Cookie Policy</a>.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  6. Data Sharing
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  6.1 Third-Party Services
                </h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li><strong className="text-gold-300">Shopify:</strong> Checkout, order processing, and customer accounts (Canada with global infrastructure) &mdash; Standard Contractual Clauses and UK-US Data Bridge</li>
                  <li><strong className="text-gold-300">Klaviyo:</strong> Email marketing platform (United Kingdom and United States regions) &mdash; UK adequacy regulations and Standard Contractual Clauses</li>
                  <li><strong className="text-gold-300">Resend:</strong> Transactional email delivery for trade application notifications (United States, with EU sending region) &mdash; Standard Contractual Clauses</li>
                  <li><strong className="text-gold-300">Sanity:</strong> Headless CMS hosting Field Manual content (United States with EU regions) &mdash; Standard Contractual Clauses</li>
                  <li><strong className="text-gold-300">Google Analytics / Google Ads:</strong> Website analytics and conversion tracking (USA) &mdash; UK-US Data Bridge and Google Ads Data Processing Terms</li>
                  <li><strong className="text-gold-300">Meta (Facebook) Pixel and Conversions API:</strong> Advertising and conversion tracking (USA) &mdash; UK-US Data Bridge and Standard Contractual Clauses. If you have accepted marketing cookies and then sign up or send us a message, a hashed copy of your email address is sent to Meta so it can match the visit to an account. It is never sent unhashed</li>
                  <li><strong className="text-gold-300">Metricool:</strong> Social media and content analytics (Spain/EU) &mdash; GDPR-compliant</li>
                  <li><strong className="text-gold-300">Ahrefs Analytics:</strong> Website analytics, loaded only with your consent to analytics cookies</li>
                  <li><strong className="text-gold-300">YouTube (Google):</strong> Videos on Field Manual pages. Nothing loads from YouTube until you press play, and it then plays from YouTube&apos;s privacy-enhanced player</li>
                  <li><strong className="text-gold-300">Ecologi:</strong> The impact badge is an image loaded from Ecologi, which receives your IP address as any web server does</li>
                  <li><strong className="text-gold-300">Microsoft 365:</strong> Email, and the record of trade account applications</li>
                  <li><strong className="text-gold-300">Mapbox:</strong> Map rendering for the Expedition Log (USA) &mdash; Standard Contractual Clauses</li>
                  <li><strong className="text-gold-300">Cloudflare:</strong> Website hosting, CDN, R2 file storage, D1 database, Turnstile bot protection (United Kingdom and European Union edge regions for our services) &mdash; GDPR-compliant with Data Processing Addendum</li>
                  <li><strong className="text-gold-300">Trustpilot:</strong> Customer review platform (Denmark/USA) &mdash; Standard Contractual Clauses</li>
                  <li><strong className="text-gold-300">Sentry:</strong> Error monitoring and performance tracking (USA) &mdash; Standard Contractual Clauses</li>
                  <li><strong className="text-gold-300">Custom Spirit Co:</strong> Our bottler and fulfilment partner, who receives delivery names, addresses and order lines to pick and dispatch orders (United Kingdom) &mdash; UK GDPR applies directly</li>
                  <li><strong className="text-gold-300">Royal Mail (Click &amp; Drop):</strong> Dispatch labels and shipping confirmations for orders (United Kingdom) &mdash; UK GDPR applies directly</li>
                  <li><strong className="text-gold-300">Cookiebot (Cybot A/S):</strong> Consent management platform (Denmark) &mdash; GDPR-compliant, data processed within the EU</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  6.2 Legal Requirements
                </h3>
                <p className="text-white">
                  We may disclose your information if required by law, court order, or to protect our rights and safety.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  7. Data Retention
                </h2>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li><strong className="text-gold-300">Bottle Map Records:</strong> Country, postcode district (UK orders), town, bottle count and order date, for as long as the map is published or until you ask for your order to be removed</li>
                  <li><strong className="text-gold-300">Newsletter Subscribers:</strong> Until you unsubscribe or 3 years of inactivity</li>
                  <li><strong className="text-gold-300">Contact Form Data:</strong> 2 years for customer service purposes</li>
                  <li><strong className="text-gold-300">Analytics Data:</strong> 14 months (Google Analytics setting)</li>
                  <li><strong className="text-gold-300">Age Verification:</strong> 12 months via browser cookie</li>
                  <li><strong className="text-gold-300">Cookie Consent:</strong> 12 months or until consent withdrawn</li>
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section className="band-dark py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  8. Your Rights (GDPR)
                </h2>
                <p className="text-white mb-4">Under GDPR, you have the following rights:</p>
                <ul className="list-disc list-inside text-white space-y-2 mb-4">
                  <li><strong className="text-gold-300">Access:</strong> Request copies of your personal data</li>
                  <li><strong className="text-gold-300">Rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong className="text-gold-300">Erasure:</strong> Request deletion of your data ("right to be forgotten")</li>
                  <li><strong className="text-gold-300">Restrict Processing:</strong> Request limitation of how we use your data</li>
                  <li><strong className="text-gold-300">Data Portability:</strong> Request transfer of your data</li>
                  <li><strong className="text-gold-300">Object:</strong> Object to processing based on legitimate interests</li>
                  <li><strong className="text-gold-300">Withdraw Consent:</strong> Withdraw consent at any time</li>
                </ul>

                <p className="text-white">
                  To exercise any of these rights, email us at{' '}
                  <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">support@jerrycanspirits.co.uk</a>. 
                  We will respond within one month.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  9. Data Security
                </h2>
                <p className="text-white mb-4">
                  We implement appropriate technical and organizational security measures to protect your personal data, including:
                </p>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Secure hosting with regular security updates</li>
                  <li>Access controls and authentication</li>
                  <li>Regular security assessments</li>
                  <li>Staff training on data protection</li>
                </ul>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  10. International Transfers
                </h2>
                <p className="text-white mb-4">
                  Some of our service providers are located outside the United Kingdom and the European Economic Area. We rely on the following transfer mechanisms depending on the provider:
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  10.1 UK or EU adequacy
                </h3>
                <p className="text-white mb-4 leading-relaxed">
                  Data processed by providers in the UK or EU (or in regions covered by a UK or EU adequacy decision) does not require additional safeguards. This applies to Klaviyo&apos;s UK infrastructure, Cloudflare&apos;s UK and EU edge regions, Cookiebot (Denmark), Metricool (Spain), and Sanity&apos;s EU regions.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  10.2 UK-US Data Bridge
                </h3>
                <p className="text-white mb-4 leading-relaxed">
                  For US providers self-certified under the UK Extension to the EU-US Data Privacy Framework, we rely on the UK-US Data Bridge. This currently applies to Google (Analytics and Ads) and Meta (Pixel and Conversions API).
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  10.3 Standard Contractual Clauses
                </h3>
                <p className="text-white mb-4 leading-relaxed">
                  For US and other non-adequate destinations not covered by the UK-US Data Bridge, we rely on the UK International Data Transfer Agreement (IDTA) or the EU Standard Contractual Clauses with UK Addendum. This applies to Shopify, Resend, Mapbox, Trustpilot, and Sentry.
                </p>

                <p className="text-white leading-relaxed">
                  For each transfer, we have assessed the destination&apos;s legal regime under the UK GDPR and concluded the safeguards provide protection equivalent to UK standards. You can request a copy of our transfer impact assessment by emailing <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">support@jerrycanspirits.co.uk</a>.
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
                  11. Age Restrictions
                </h2>
                <p className="text-white">
                  Our website is intended for individuals aged 18 and over due to alcohol-related content. We do not knowingly collect personal data from individuals under 18. If we become aware that we have collected such data, we will delete it promptly.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  12. Changes to This Policy
                </h2>
                <p className="text-white">
                  We may update this privacy policy from time to time. Any changes will be posted on this page with an updated "last modified" date. For significant changes, we may notify you by email or through a prominent notice on our website.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  13. Contact & Complaints
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  13.1 Contact Us
                </h3>
                <p className="text-white mb-4">
                  For any privacy-related questions or to exercise your rights:
                </p>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20 mb-6">
                  <ul className="list-disc list-inside text-white space-y-2">
                    <li>Email: <a href="mailto:support@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">support@jerrycanspirits.co.uk</a></li>
                    <li>Data protection contact: <a href="mailto:compliance@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">compliance@jerrycanspirits.co.uk</a></li>
                    <li>Contact Form: <a href="/contact/" className="text-gold-300 hover:text-gold-200 underline">jerrycanspirits.co.uk/contact</a></li>
                  </ul>
                </div>

                <p className="text-white mt-4 mb-4">
                  If you are unhappy with how we have handled your personal data, tell us first at{' '}
                  <a href="mailto:compliance@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">compliance@jerrycanspirits.co.uk</a>.
                  We will acknowledge your complaint within 30 days and reply without undue delay.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  13.2 Supervisory Authority
                </h3>
                <p className="text-white mb-4">
                  Jerry Can Spirits Ltd is registered with the UK Information Commissioner's Office (ICO) as a data controller, registration number ZC024800. You have the right to lodge a complaint with the ICO:
                </p>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li>Website: <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-gold-300 hover:text-gold-200 underline">ico.org.uk</a></li>
                  <li>Phone: 0303 123 1113</li>
                  <li>Post: Information Commissioner's Office, Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF</li>
                </ul>
              </section>
            </div>

            {/* Footer */}
            <div className="mt-12 p-8 bg-jerry-green-800/40 backdrop-blur-sm rounded-xl border border-gold-500/20 text-center">
              <p className="text-parchment-300 text-sm">
                <strong className="text-gold-300">
                  This privacy policy was last updated on {lastUpdated}.
                </strong>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}