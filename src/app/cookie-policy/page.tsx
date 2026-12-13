import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'
import { ORG_REF } from '@/lib/jsonLd'

// WebPage schema for cookie policy
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Cookie Policy',
  description: 'Learn about how Jerry Can Spirits uses cookies to enhance your browsing experience and protect your privacy. Manage your cookie preferences.',
  url: 'https://jerrycanspirits.co.uk/cookie-policy/',
  publisher: ORG_REF,
  inLanguage: 'en-GB',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Jerry Can Spirits',
    url: 'https://jerrycanspirits.co.uk',
  },
}

export const metadata: Metadata = {
  title: "Cookie Policy: The Cookies We Set and Why",
  description: "Learn about how Jerry Can Spirits uses cookies to enhance your browsing experience and protect your privacy. Manage your cookie preferences.",
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/cookie-policy/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Cookie Policy | Jerry Can Spirits®',
    description: 'Learn about how Jerry Can Spirits uses cookies to enhance your browsing experience and protect your privacy. Manage your cookie preferences.',
    url: 'https://jerrycanspirits.co.uk/cookie-policy/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function CookiePolicy() {
  const lastUpdated = '13 December 2026'

  return (
    <>
      <StructuredData data={webPageSchema} id="cookie-policy-webpage-schema" />
      <main>
        {/* Header */}
        <section className="band-dark pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading as="h1" eyebrow="Legal">
              Cookie Policy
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
                  What Are Cookies?
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  Cookies are small text files that are placed on your device when you visit our website. 
                  They help us provide you with a better experience by remembering your preferences and 
                  understanding how you use our site.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  How We Use Cookies
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  Jerry Can Spirits uses cookies for several purposes to enhance your browsing experience 
                  and improve our services. We categorize our cookies into different types based on their function.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Types of Cookies We Use
                </h2>

                {/* Essential Cookies */}
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20 mb-6">
                  <h3 className="text-xl font-serif font-semibold text-gold-300 mb-3">Essential Cookies</h3>
                  <div className="space-y-2 mb-4">
                    <p className="text-white"><strong className="text-gold-300">Purpose:</strong> Required for basic website functionality</p>
                    <p className="text-white"><strong className="text-gold-300">Duration:</strong> Session and persistent (up to 12 months)</p>
                    <p className="text-white"><strong className="text-gold-300">Legal Basis:</strong> Legitimate interest (essential for service provision)</p>
                  </div>
                  <h4 className="text-lg font-semibold text-gold-300 mb-3">Examples include:</h4>
                  <ul className="list-disc list-inside text-white space-y-1">
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">ageVerified</code> - Remembers age verification status (12 months)</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">jcs_trade_sid</code> - Keeps a trade customer signed in to the trade portal (30 days)</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">isBot</code> - Set only for known search engine crawlers, so they are not shown the age check (1 hour)</li>
                    <li>Session cookies for site functionality and security</li>
                  </ul>
                </div>

                {/* Marketing Cookies */}
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20 mb-6">
                  <h3 className="text-xl font-serif font-semibold text-gold-300 mb-3">Marketing Cookies</h3>
                  <div className="space-y-2 mb-4">
                    <p className="text-white"><strong className="text-gold-300">Purpose:</strong> Personalize content and track marketing effectiveness</p>
                    <p className="text-white"><strong className="text-gold-300">Duration:</strong> Up to 2 years</p>
                    <p className="text-white"><strong className="text-gold-300">Legal Basis:</strong> Consent</p>
                  </div>
                  <h4 className="text-lg font-semibold text-gold-300 mb-3">Examples include:</h4>
                  <ul className="list-disc list-inside text-white space-y-1">
                    <li><strong className="text-gold-300">Meta (Facebook) Pixel:</strong> Advertising attribution and retargeting (cookies _fbp and _fbc)</li>
                    <li><strong className="text-gold-300">Google Ads:</strong> Conversion tracking for advertising campaigns</li>
                    <li><strong className="text-gold-300">Google customer reviews badge:</strong> Shows our Google seller rating</li>
                    <li><strong className="text-gold-300">Klaviyo:</strong> Email marketing and customer segmentation</li>
                  </ul>
                </div>

                {/* Analytics Cookies */}
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20 mb-6">
                  <h3 className="text-xl font-serif font-semibold text-gold-300 mb-3">Analytics Cookies</h3>
                  <div className="space-y-2 mb-4">
                    <p className="text-white"><strong className="text-gold-300">Purpose:</strong> Understand how visitors interact with our website</p>
                    <p className="text-white"><strong className="text-gold-300">Duration:</strong> Up to 2 years</p>
                    <p className="text-white"><strong className="text-gold-300">Legal Basis:</strong> Consent</p>
                  </div>
                  <h4 className="text-lg font-semibold text-gold-300 mb-3">Examples include:</h4>
                  <ul className="list-disc list-inside text-white space-y-1">
                    <li><strong className="text-gold-300">Google Analytics:</strong> Website traffic and user behaviour analysis</li>
                    <li><strong className="text-gold-300">Metricool:</strong> Social media and content analytics</li>
                    <li><strong className="text-gold-300">Ahrefs Analytics:</strong> Website traffic analysis</li>
                    <li><strong className="text-gold-300">Mapbox:</strong> Maps on the Expedition Log and the stockist finder</li>
                  </ul>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  What the Site Stores in Your Browser
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  Besides cookies, the site keeps a few small items in your browser&apos;s own storage. None of them is sent to an advertiser. Local storage is kept until you clear it; session storage is cleared when you close the tab.
                </p>
                <h3 className="text-xl font-serif font-semibold text-gold-300 mb-3">Needed for the site to work</h3>
                <ul className="list-disc list-inside text-white space-y-2 mb-6">
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">ageVerified</code> (local storage): that you confirmed you are 18 or over, alongside the cookie of the same name</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">selectedRegion</code> (local storage): the country you chose at the age check</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">shopify_cart_id</code> (local storage): links your basket to Shopify so it survives a refresh</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">trade-application-draft</code> (session storage): a trade application you are part way through, so a refresh does not lose it</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">jcs_referral_code</code> (local storage): a referral code from a link you followed, so it can be applied at checkout</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">affiliate_dt_id</code> (session storage): a Shopify Collabs referral ID from a creator&apos;s link you followed, passed to checkout so the referral is credited</li>
                </ul>
                <h3 className="text-xl font-serif font-semibold text-gold-300 mb-3">Remembering your choices</h3>
                <ul className="list-disc list-inside text-white space-y-2">
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">utm_params</code> (session storage): the campaign tags and Google Ads click ID on the link you arrived from, passed to checkout so we can see which campaign led to an order. Stored only if you accept marketing cookies</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">jcs:bar</code> (local storage): the bottles you tick in What&apos;s in my bar</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">jcs:bar:spotlight</code> (local storage): your spotlight setting in What&apos;s in my bar, saved only if you accept preference cookies</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">jcs_first_pour_signed_up</code> (local storage): that you have signed up, so we do not ask again</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">promoBannerDismissed</code> (local storage): that you closed the promotion banner</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">announcement-dismissed</code> (session storage): that you closed the announcement bar</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">shipping-banner-dismissed</code> (session storage): that you closed the delivery banner</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">social_proof_seen</code> (session storage): that the recent-order note has been shown once this visit</li>
                    <li><code className="bg-jerry-green-700 px-2 py-1 rounded-sm text-gold-200">pwa-visit-count</code> (local storage): how many times you have visited, so the option to add the site to your home screen appears only after a few visits</li>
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
                  Third-Party Services
                </h2>
                <p className="text-white mb-4">We work with trusted third-party services that may set their own cookies:</p>

                <div className="space-y-4">
                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Cookiebot — Consent Management</h4>
                    <p className="text-white">
                      Manages your cookie consent preferences and records consent for compliance purposes.{' '}
                      <a href="https://www.cookiebot.com/en/privacy-policy/" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Cookiebot's Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Google Analytics / Google Ads — Analytics</h4>
                    <p className="text-white">
                      Website analytics and advertising conversion tracking.{' '}
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Google's Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Meta (Facebook) Pixel — Marketing</h4>
                    <p className="text-white">
                      Advertising attribution and retargeting across Meta platforms.{' '}
                      <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Meta's Privacy Policy
                      </a>
                    </p>
                    <p className="text-white mt-2">
                      When you accept marketing cookies we also set a first-party cookie, jcs_eid, holding a random identifier. We send it to Meta only in hashed form, so that Meta can match the visits it records in your browser with the same visits our server reports. It expires after one year, and we delete it if you withdraw consent. If you then sign up or send us a message, a second cookie, jcs_em, holds a hashed copy of your email address for 90 days for the same purpose. It is deleted if you withdraw consent.
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Mapbox — Statistics</h4>
                    <p className="text-white">
                      Draws the map on the Expedition Log. It loads only if you accept statistics cookies, and its library keeps a small usage record in your browser (mapbox.eventData) to report map loads to Mapbox.{' '}
                      <a href="https://www.mapbox.com/legal/privacy" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Mapbox's Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Cloudflare Turnstile — Necessary</h4>
                    <p className="text-white">
                      Protects our forms from automated abuse. It sets a short-lived value (cf.turnstile.u) to tell a person from a bot, and needs no consent because the site cannot accept a form safely without it.{' '}
                      <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Cloudflare's Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Klaviyo — Marketing</h4>
                    <p className="text-white">
                      Email marketing platform used for newsletters and customer communications.{' '}
                      <a href="https://privacy.klaviyo.com/policies/?name=klaviyo-privacy-policy" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Klaviyo's Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Metricool — Analytics</h4>
                    <p className="text-white">
                      Social media scheduling and content analytics platform.{' '}
                      <a href="https://metricool.com/privacy-policy/" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Metricool&apos;s Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Trustpilot — Reviews</h4>
                    <p className="text-white">
                      Customer review platform used to collect and display verified product reviews.{' '}
                      <a href="https://corporate.trustpilot.com/legal/for-reviewers/privacy-policy-end-user/" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Trustpilot's Privacy Policy
                      </a>
                    </p>
                  </div>

                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Sentry — Performance</h4>
                    <p className="text-white">
                      Error monitoring and performance tracking to help us identify and fix issues.{' '}
                      <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        View Sentry's Privacy Policy
                      </a>
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Managing Your Cookie Preferences
                </h2>
                <p className="text-white mb-6">You have several options for controlling cookies:</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                    <h4 className="text-lg font-semibold text-gold-300 mb-3">On Our Website</h4>
                    <ul className="list-disc list-inside text-white space-y-2">
                      <li>Use our cookie banner to select your preferences</li>
                      <li>Change your mind at any time using the cookie settings (found in our website footer)</li>
                      <li>Essential cookies cannot be disabled as they're required for basic functionality</li>
                    </ul>
                  </div>

                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                    <h4 className="text-lg font-semibold text-gold-300 mb-3">In Your Browser</h4>
                    <ul className="list-disc list-inside text-white space-y-2">
                      <li>Most browsers allow you to block cookies entirely</li>
                      <li>You can delete existing cookies from your browser settings</li>
                      <li>Set preferences for specific websites</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gold-300 mb-3">Browser-Specific Instructions:</h4>
                  <ul className="grid md:grid-cols-2 gap-2 text-white">
                    <li>
                      <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        Google Chrome
                      </a>
                    </li>
                    <li>
                      <a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        Mozilla Firefox
                      </a>
                    </li>
                    <li>
                      <a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        Safari
                      </a>
                    </li>
                    <li>
                      <a href="https://support.microsoft.com/en-us/edge/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use" target="_blank" rel="noopener noreferrer"
                         className="text-gold-300 hover:text-gold-200 underline">
                        Microsoft Edge
                      </a>
                    </li>
                  </ul>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Data Retention
                </h2>
                <p className="text-white mb-4">
                  We retain cookie data for different periods depending on the cookie type:
                </p>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li><strong className="text-gold-300">Session cookies:</strong> Deleted when you close your browser</li>
                  <li><strong className="text-gold-300">Essential cookies:</strong> Up to 30 days</li>
                  <li><strong className="text-gold-300">Marketing cookies:</strong> Up to 2 years (or until consent is withdrawn)</li>
                  <li><strong className="text-gold-300">Analytics cookies:</strong> Up to 2 years (or until consent is withdrawn)</li>
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section className="band-light py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Your Rights
                </h2>
                <p className="text-white mb-4">Under GDPR and UK GDPR, you have the following rights regarding your data:</p>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li><strong className="text-gold-300">Right to withdraw consent:</strong> Change your cookie preferences at any time</li>
                  <li><strong className="text-gold-300">Right to access:</strong> Request information about data we hold about you</li>
                  <li><strong className="text-gold-300">Right to rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong className="text-gold-300">Right to erasure:</strong> Request deletion of your data</li>
                  <li><strong className="text-gold-300">Right to data portability:</strong> Request transfer of your data</li>
                </ul>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Changes to This Policy
                </h2>
                <p className="text-white">
                  We may update this Cookie Policy from time to time to reflect changes in our practices 
                  or legal requirements. We will notify you of any significant changes by updating the 
                  "Last updated" date at the top of this page.
                </p>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Contact Us
                </h2>
                <p className="text-white mb-4">
                  If you have any questions about our use of cookies or this Cookie Policy, 
                  please contact us:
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
                      <strong className="text-gold-300">Website:</strong>{' '}
                      <a href="/contact/" className="text-gold-300 hover:text-gold-200 underline">Contact Form</a>
                    </p>
                    <p className="text-white">
                      <strong className="text-gold-300">Address:</strong><br />
                      Jerry Can Spirits Ltd<br />
                      United Kingdom
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="mt-12 p-8 bg-jerry-green-800/40 backdrop-blur-sm rounded-xl border border-gold-500/20 text-center">
              <p className="text-parchment-300 text-sm">
                <strong className="text-gold-300">
                  This cookie policy was last updated on {lastUpdated} and is compliant with GDPR, UK GDPR, and applicable data protection laws.
                </strong>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}