import Image from 'next/image'
import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'
import { ORG_REF } from '@/lib/jsonLd'

// WebPage schema for terms of service
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Terms of Service',
  description: 'Jerry Can Spirits® Terms of Service and conditions of use. Legal terms governing the use of our website and purchase of our premium spirits.',
  url: 'https://jerrycanspirits.co.uk/terms-of-service/',
  publisher: ORG_REF,
  inLanguage: 'en-GB',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Jerry Can Spirits',
    url: 'https://jerrycanspirits.co.uk',
  },
}

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Jerry Can Spirits® Terms of Service and conditions of use. Legal terms governing the use of our website and purchase of our premium spirits.",
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/terms-of-service/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Terms of Service | Jerry Can Spirits®',
    description: 'Jerry Can Spirits® Terms of Service and conditions of use. Legal terms governing the use of our website and purchase of our premium spirits.',
    url: 'https://jerrycanspirits.co.uk/terms-of-service/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsOfService() {
  const lastUpdated = '13 December 2026'

  return (
    <>
      <StructuredData data={webPageSchema} id="terms-of-service-webpage-schema" />
      <main>
        {/* Header */}
        <section className="band-dark pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading as="h1" eyebrow="Legal">
              Terms of Service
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
                  1. Acceptance of Terms
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  By accessing and using the Jerry Can Spirits® website ("the Site"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  2. About Jerry Can Spirits®
                </h2>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <p className="text-white mb-2">
                    <strong className="text-gold-300">Company:</strong> Jerry Can Spirits® Ltd
                  </p>
                  <p className="text-white mb-2">
                    <strong className="text-gold-300">Company Number:</strong> 16618770 (registered in England and Wales)
                  </p>
                  <p className="text-white mb-2">
                    <strong className="text-gold-300">Registered Address:</strong> 167-169 Great Portland Street, Mayfair, London, W1W 5PF
                  </p>
                  <p className="text-white mb-2">
                    <strong className="text-gold-300">VAT Registration:</strong> GB 499 6389 03
                  </p>
                  <p className="text-white mb-2">
                    <strong className="text-gold-300">AWRS Number:</strong> XFAW 000 0012 3072
                  </p>
                  <p className="text-white mb-2">
                    <strong className="text-gold-300">Trademark:</strong> UK00004263767 (Classes 33, 35)
                  </p>
                  <p className="text-white">
                    <strong className="text-gold-300">Contact:</strong>{' '}
                    <a href="mailto:legal@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                      legal@jerrycanspirits.co.uk
                    </a>
                  </p>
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
                  3. Age Restrictions
                </h2>
                <div className="bg-red-900/40 backdrop-blur-sm rounded-lg p-6 border border-red-600/30">
                  <div className="flex items-center gap-3 mb-2">
                    {/* Portman Group 18+ symbol, reversed-out version for the dark panel. Licensed artwork, hosted with the other logos. */}
                    <Image
                      src="https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/a62441f1-45f0-4d95-a7c1-ad38802a6e00/public"
                      alt="18+"
                      width={40}
                      height={40}
                      className="w-10 h-10 shrink-0"
                    />
                    <h3 className="text-lg font-semibold text-red-200">18+ Only</h3>
                  </div>
                  <p className="text-red-100 mb-2">
                    You must be 18 years or older to access this website and purchase our products. By using this site, you warrant that you are of legal drinking age in your jurisdiction.
                  </p>
                  <p className="text-red-100">
                    We reserve the right to request proof of age at any time and may refuse service or cancel orders if adequate proof cannot be provided.
                  </p>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  4. Use of the Website
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  4.1 Permitted Use
                </h3>
                <p className="text-white mb-4">
                  You may use our website for lawful purposes only. You agree not to use the site:
                </p>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                  <li>In any way that breaks any law or regulation that applies, in the United Kingdom or anywhere else</li>
                  <li>To attempt unauthorized access to our systems or networks</li>
                  <li>To introduce viruses, trojans, or other malicious or technologically harmful material</li>
                  <li>To attempt to interfere with the proper working of the website</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  4.2 Account Security
                </h3>
                <p className="text-white mb-4">
                  If you create an account, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  4.3 Content You Share With Us
                </h3>
                <p className="text-white mb-4">
                  If you post to our social media accounts, or tag or mention us, our{' '}
                  <a href="/community-guidelines/" className="text-gold-300 hover:text-gold-200 underline">Community Guidelines</a>{' '}
                  apply. We may remove content that breaks them. We reshare your content only with your permission.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  5. Product Information and Orders
                </h2>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.1 Product Descriptions
                </h3>
                <p className="text-white mb-4">
                  We strive to ensure product information is accurate. However, we do not warrant that product descriptions or other content is error-free, complete, or current.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.2 Orders and Payment
                </h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-4">
                  <li>All orders are subject to acceptance and availability</li>
                  <li>We reserve the right to refuse or cancel any order</li>
                  <li>Prices are subject to change without notice, except for subscriptions, where 5.5 applies</li>
                  <li>Payment must be received before dispatch</li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.3 Delivery
                </h3>
                <p className="text-white mb-4">
                  Delivery times are estimates. This does not affect your right under the Consumer Rights Act 2015 to delivery within 30 days of your order unless we agree otherwise. Risk of loss and title pass to you upon delivery.
                  See our <a href="/shipping-returns/" className="text-gold-300 hover:text-gold-200 underline">Shipping & Returns</a> policy for full details.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.4 Consumer Contracts Regulations 2013
                </h3>
                <p className="text-white mb-4">
                  As a UK consumer purchasing online, you have rights under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013. If you change your mind, you can cancel within 14 days of delivery and then have 14 days to return unopened products, with return postage at your own expense. We refund the price and the standard delivery charge. See our <a href="/shipping-returns/" className="text-gold-300 hover:text-gold-200 underline">Shipping & Returns</a> policy for how to return an item and for a <a href="/shipping-returns/#cancellation-form" className="text-gold-300 hover:text-gold-200 underline">cancellation form</a>.
                </p>
                <p className="text-white">
                  This does not affect your statutory rights in respect of faulty, damaged, or incorrectly dispatched goods, which are covered under the Consumer Rights Act 2015.
                </p>

                <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                  5.5 Subscriptions
                </h3>
                <p className="text-white">
                  Subscribe and save sends a bottle of Expedition Spiced Rum every one, two or three months, at the subscription price shown when you subscribe. You pay for each delivery when it is dispatched, from the card you subscribed with. There is no minimum term: you can skip a delivery, pause, change how often it arrives, or cancel at any time from your account, up to the day the next payment is taken. If the price changes, we will email you at least 14 days before the next payment, and you can cancel before it applies. If we cannot supply the rum, we will pause your subscription and tell you by email; you will never be charged for a delivery we cannot make. Our returns policy applies to every delivery.
                </p>
              </section>
            </div>
          </div>
        </section>

        <section className="band-light py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <section id="intellectual-property" className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  6. Intellectual Property Rights
                </h2>
                <p className="text-white mb-4">
                  The Jerry Can Spirits® website and its content, features, and functionality are owned by Jerry Can Spirits® Ltd and protected by international copyright, trademark, and other intellectual property laws.
                </p>
                <div className="bg-gold-900/20 backdrop-blur-sm rounded-lg p-6 border border-gold-500/30 mb-4">
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">Trademark Notice</h3>
                  <p className="text-white mb-2">
                    Jerry Can Spirits® is a registered trademark (UK00004263767) of Jerry Can Spirits Ltd for:
                  </p>
                  <ul className="list-disc list-inside text-white space-y-1 ml-4 mb-3">
                    <li><strong>Class 33:</strong> Spirits, alcoholic beverages, rum, and related products</li>
                    <li><strong>Class 35:</strong> Retail and wholesale services in relation to alcoholic beverages</li>
                  </ul>
                  {/* Pour IQ is a separate company; this notice is HELD until the
                      trade mark transfers with the corporate separation. */}
                  <p className="text-white mb-2 mt-4">
                    Pour IQ® is a registered trademark (UK00004387466) of Jerry Can Spirits Ltd for:
                  </p>
                  <ul className="list-disc list-inside text-white space-y-1 ml-4 mb-3">
                    <li><strong>Class 9:</strong> Computer software for the hospitality industry, including software for cost, menu, and recipe analysis</li>
                    <li><strong>Class 35:</strong> Business management, business analysis, and data processing services</li>
                    <li><strong>Class 42:</strong> Software as a service (SaaS) for the management and analysis of food and beverage costs, recipes, menus, and inventory</li>
                  </ul>
                  <p className="text-white text-sm">
                    All trademarks, logos, and service marks displayed on this website are our property or the property of other third parties. You are not permitted to use these marks without our prior written consent or the consent of such third party.
                  </p>
                </div>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <h3 className="text-lg font-semibold text-gold-300 mb-3">You may not:</h3>
                  <ul className="list-disc list-inside text-white space-y-1">
                    <li>Reproduce, distribute, or create derivative works</li>
                    <li>Use our registered trademarks without written permission</li>
                    <li>Reverse engineer or attempt to extract source code</li>
                    <li>Remove or alter copyright or trademark notices</li>
                  </ul>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  7. Privacy Policy
                </h2>
                <p className="text-white mb-4">
                  Your privacy is important to us. Please review our{' '}
                  <a href="/privacy-policy/" className="text-gold-300 hover:text-gold-200 underline">Privacy Policy</a>{' '}
                  and{' '}
                  <a href="/cookie-policy/" className="text-gold-300 hover:text-gold-200 underline">Cookie Policy</a>{' '}
                  which also govern your use of the Site.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  8. Limitation of Liability
                </h2>
                <p className="text-white mb-4">
                  To the maximum extent permitted by law, Jerry Can Spirits® Ltd shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from:
                </p>
                <ul className="list-disc list-inside text-white space-y-2 mb-4">
                  <li>Use or inability to use our website or products</li>
                  <li>Unauthorized access to or alteration of your data</li>
                  <li>Any other matter relating to the website or service</li>
                </ul>
                <p className="text-white text-sm mb-4">
                  This limitation applies whether the alleged liability is based on contract, tort, negligence, strict liability, or any other basis.
                </p>
                <p className="text-white text-sm">
                  Nothing in these terms limits or excludes our liability for death or personal injury caused by our negligence, for fraud, or for any right you have as a consumer that cannot be limited by law.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  9. Indemnification
                </h2>
                <p className="text-white mb-4">
                  You agree to defend, indemnify, and hold harmless Jerry Can Spirits® Ltd from and against any claims, damages, obligations, losses, liabilities, costs, and expenses arising from your use of the website or violation of these terms.
                </p>
              </section>
            </div>
          </div>
        </section>

        <section className="band-dark py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  10. Governing Law
                </h2>
                <p className="text-white mb-4">
                  These Terms of Service shall be governed by and construed in accordance with the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  11. Changes to Terms
                </h2>
                <p className="text-white mb-4">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on the website. Your continued use of the site after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  12. Severability
                </h2>
                <p className="text-white mb-4">
                  If any provision of these terms is found to be unenforceable, the remaining provisions will remain in full force and effect.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  13. Competitions and Promotions
                </h2>

                <div className="space-y-4 text-white leading-relaxed">
                  <p>
                    From time to time, Jerry Can Spirits® may run competitions, prize draws, or promotional events (&quot;Promotions&quot;) via our website or social media platforms.
                  </p>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-2">Eligibility</h3>
                    <ul className="list-disc list-inside space-y-1 text-parchment-200 ml-4">
                      <li>Open to UK residents aged 18 or over only</li>
                      <li>Employees of Jerry Can Spirits® and their immediate families are not eligible</li>
                      <li>Entry is free and no purchase is necessary unless otherwise stated</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-2">Entry and Winner Selection</h3>
                    <p className="text-parchment-200 mb-2">
                      Entry methods, prize details, and entry periods will be specified for each Promotion. Winners will be selected at random or as otherwise stated, and notified via the platform on which they entered or by email within 7 days of the draw date.
                    </p>
                    <p className="text-parchment-200">
                      Winners must respond within 28 days or the prize will be forfeited and a replacement winner selected.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-2">General Conditions</h3>
                    <ul className="list-disc list-inside space-y-1 text-parchment-200 ml-4">
                      <li>Prizes are non-transferable and no cash alternative is available</li>
                      <li>The Promoter reserves the right to verify eligibility and request proof of age</li>
                      <li>The Promoter&apos;s decision is final and no correspondence will be entered into</li>
                      <li>The Promoter reserves the right to cancel or amend Promotions at any time</li>
                    </ul>
                  </div>

                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-4 border border-gold-500/20">
                    <p className="text-sm text-parchment-300">
                      <strong className="text-gold-300">Platform Disclaimer:</strong> Promotions run via social media platforms are in no way sponsored, endorsed, administered by, or associated with Meta, Instagram, Facebook, Twitter/X, or any other social media platform. By entering, you release these platforms from any liability.
                    </p>
                  </div>

                  <p className="text-parchment-200">
                    <strong className="text-gold-300">Promoter:</strong> Jerry Can Spirits® Ltd, England and Wales. Contact:{' '}
                    <a href="mailto:legal@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                      legal@jerrycanspirits.co.uk
                    </a>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="band-light py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  14. Referral Scheme
                </h2>

                <div className="space-y-4 text-white leading-relaxed">
                  <p>
                    We operate a referral scheme. After you place an order, you may receive a personal referral code to share. A person who places an order using your code receives a discount, and once that order is complete you receive a reward code of your own.
                  </p>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-2">Code Terms</h3>
                    <ul className="list-disc list-inside space-y-1 text-parchment-200 ml-4">
                      <li>The discount is 10% off the order value</li>
                      <li>Codes are valid for 90 days from the date of issue, after which they expire</li>
                      <li>Each code is single use and limited to one per customer</li>
                      <li>A referral code cannot be combined with other offers or discount codes; a reward code may be combined with other order, product, and shipping discounts</li>
                      <li>Codes have no cash value and are non-transferable</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-2">Eligibility</h3>
                    <ul className="list-disc list-inside space-y-1 text-parchment-200 ml-4">
                      <li>Open to UK residents aged 18 or over</li>
                      <li>Employees of Jerry Can Spirits® and their immediate families are not eligible for referral rewards</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-2">Misuse and Changes</h3>
                    <p className="text-parchment-200">
                      We reserve the right to amend, suspend, or withdraw the referral scheme and to change these terms at any time. We may withhold or cancel any code, and cancel any order, where we reasonably believe the scheme has been misused, including self-referral, the generation of codes by automated means, or any attempt to circumvent these terms.
                    </p>
                  </div>

                  <p className="text-parchment-200">
                    <strong className="text-gold-300">Contact:</strong> For questions about the referral scheme,{' '}
                    <a href="mailto:legal@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                      legal@jerrycanspirits.co.uk
                    </a>
                  </p>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  15. Contact Information
                </h2>
                <p className="text-white mb-4">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <div className="space-y-2">
                    <p className="text-white">
                      <strong className="text-gold-300">Email:</strong>{' '}
                      <a href="mailto:legal@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                        legal@jerrycanspirits.co.uk
                      </a>
                    </p>
                    <p className="text-white">
                      <strong className="text-gold-300">Website:</strong>{' '}
                      <a href="/contact/" className="text-gold-300 hover:text-gold-200 underline">Contact Form</a>
                    </p>
                    <p className="text-white">
                      <strong className="text-gold-300">Address:</strong><br />
                      Jerry Can Spirits® Ltd<br />
                      167-169 Great Portland Street<br />
                      Mayfair, London, W1W 5PF
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="mt-12 p-8 bg-jerry-green-800/40 backdrop-blur-sm rounded-xl border border-gold-500/20 text-center">
              <p className="text-parchment-300 text-sm mb-4">
                <strong className="text-gold-300">
                  These Terms of Service were last updated on {lastUpdated}.
                </strong>
              </p>
              <p className="text-parchment-400 text-xs">
                These terms are governed by the laws of England and Wales. We recommend you retain a copy for your records.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}