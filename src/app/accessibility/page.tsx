import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'
import { ORG_REF } from '@/lib/jsonLd'

// WebPage schema for accessibility statement
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Accessibility Statement',
  description: 'Jerry Can Spirits accessibility statement and commitment to providing an inclusive web experience for all users, including those with disabilities.',
  url: 'https://jerrycanspirits.co.uk/accessibility/',
  publisher: ORG_REF,
  inLanguage: 'en-GB',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Jerry Can Spirits',
    url: 'https://jerrycanspirits.co.uk',
  },
}

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Jerry Can Spirits accessibility statement and commitment to providing an inclusive web experience for all users, including those with disabilities.",
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/accessibility/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Accessibility Statement | Jerry Can Spirits®',
    description: 'Jerry Can Spirits accessibility statement and commitment to providing an inclusive web experience for all users, including those with disabilities.',
    url: 'https://jerrycanspirits.co.uk/accessibility/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Accessibility() {
  const lastUpdated = '13 December 2026'

  return (
    <>
      <StructuredData data={webPageSchema} id="accessibility-webpage-schema" />
      <main>
        {/* Header */}
        <section className="band-dark pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading as="h1" eyebrow="Legal">
              Accessibility Statement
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
                  Our Commitment
                </h2>
                <p className="text-white mb-4 leading-relaxed">
                  Jerry Can Spirits is committed to providing a website that is accessible to all users, 
                  including those with disabilities. We believe that everyone should have equal access 
                  to information and functionality on our website.
                </p>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <p className="text-gold-300 font-semibold mb-2">Our Goal:</p>
                  <p className="text-white">
                    To meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. The site is partially compliant today. The gaps we know about are listed under Known Limitations.
                  </p>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Accessibility Standards
                </h2>
                <p className="text-white mb-4">
                  We work to the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA. Our last review was a review of the site's code in December 2026. It was not a test with assistive technology or with disabled users.
                </p>

                <h3 className="text-xl font-serif font-semibold text-gold-300 mt-6 mb-3">
                  WCAG Principles
                </h3>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Perceivable</h4>
                    <p className="text-white text-sm">
                      Information must be presentable in ways users can perceive, including alternative text 
                      for images and sufficient color contrast.
                    </p>
                  </div>
                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Operable</h4>
                    <p className="text-white text-sm">
                      Interface components must be operable through keyboard navigation and provide 
                      sufficient time for users to interact with content.
                    </p>
                  </div>
                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Understandable</h4>
                    <p className="text-white text-sm">
                      Information and UI operation must be understandable, with clear navigation 
                      and predictable functionality.
                    </p>
                  </div>
                  <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Robust</h4>
                    <p className="text-white text-sm">
                      Content must be robust enough to be interpreted reliably by assistive technologies 
                      and future web technologies.
                    </p>
                  </div>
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
                  Current Accessibility Features
                </h2>
                <p className="text-white mb-4">
                  We have implemented the following accessibility features on our website:
                </p>

                <div className="space-y-4">
                  <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                    Navigation & Structure
                  </h3>
                  <ul className="list-disc list-inside text-white space-y-2 mb-6">
                    <li>Logical heading structure (H1, H2, H3, etc.)</li>
                    <li>Skip navigation links for keyboard users</li>
                    <li>Consistent navigation across all pages</li>
                    <li>Clear page titles and meta descriptions</li>
                  </ul>

                  <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                    Visual Design
                  </h3>
                  <ul className="list-disc list-inside text-white space-y-2 mb-6">
                    <li>Text that can be enlarged with browser zoom</li>
                    <li>Alternative text for all informative images</li>
                    <li>Colour is not the sole means of conveying information</li>
                    <li>Readable fonts and appropriate font sizes</li>
                  </ul>

                  <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                    Interaction & Forms
                  </h3>
                  <ul className="list-disc list-inside text-white space-y-2 mb-6">
                    <li>Keyboard access to the age check, menus, search, basket and forms</li>
                    <li>Visible focus indicators</li>
                    <li>Labels on form fields</li>
                    <li>Form errors and confirmations announced to screen readers</li>
                  </ul>

                  <h3 className="text-xl font-serif font-semibold text-white mt-6 mb-3">
                    Technical Implementation
                  </h3>
                  <ul className="list-disc list-inside text-white space-y-2">
                    <li>Semantic HTML markup</li>
                    <li>ARIA labels and descriptions where needed</li>
                    <li>Responsive design for various devices and screen sizes</li>
                  </ul>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Ongoing Improvements
                </h2>
                <p className="text-white mb-4">
                  How we work on accessibility:
                </p>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <ul className="list-disc list-inside text-white space-y-2">
                    <li>We review the site's code against WCAG 2.2 Level AA and fix what we find</li>
                    <li>We act on accessibility problems that visitors report to us</li>
                    <li>We update this statement when the known limitations change</li>
                  </ul>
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
                  Known Limitations
                </h2>
                <p className="text-white mb-4">
                  These parts of the website do not yet meet the standard:
                </p>
                <ul className="list-disc list-inside text-white space-y-2 mb-4">
                  <li>Some text does not have enough colour contrast: error messages, muted text on light sections, and text on some gold buttons</li>
                  <li>Zooming and panning product photos needs a mouse or touch screen</li>
                  <li>The ingredient picker on the What's In My Bar page cannot be closed from the keyboard</li>
                  <li>Submenus in the desktop navigation may be hard to reach with a screen reader.</li>
                  <li>The moving text strip can only be paused by hovering over it</li>
                  <li>On phones the cookie banner shows a shortened explanation</li>
                  <li>The site has not yet been tested with a screen reader</li>
                  <li>Checkout is provided by Shopify, and we do not control its accessibility</li>
                </ul>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Assistive Technology Compatibility
                </h2>
                <p className="text-white mb-4">
                  We have not yet tested the website with assistive technology. We intend to test with:
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-3">Screen Readers (not yet tested)</h3>
                    <ul className="list-disc list-inside text-white space-y-1 text-sm">
                      <li>NVDA (Windows)</li>
                      <li>JAWS (Windows)</li>
                      <li>VoiceOver (macOS/iOS)</li>
                      <li>TalkBack (Android)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gold-300 mb-3">Browsers</h3>
                    <ul className="list-disc list-inside text-white space-y-1 text-sm">
                      <li>Chrome, Firefox, Safari, Edge</li>
                      <li>Mobile browsers on iOS and Android</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-jerry-green-800/40 border-l-4 border-gold-500">
                  <p className="text-white text-sm">
                    <strong className="text-gold-300">Note:</strong> If you experience any accessibility issues, please report them to help us improve.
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
                  Feedback & Support
                </h2>
                <p className="text-white mb-4">
                  We value your feedback on the accessibility of our website. If you encounter any 
                  accessibility barriers or have suggestions for improvement, please contact us:
                </p>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                  <div className="space-y-3">
                    <p className="text-white">
                      <strong className="text-gold-300">Email:</strong>{' '}
                      <a href="mailto:accessibility@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                        accessibility@jerrycanspirits.co.uk
                      </a>
                    </p>
                    <p className="text-white">
                      <strong className="text-gold-300">Subject Line:</strong> Website Accessibility Feedback
                    </p>
                    <p className="text-white">
                      <strong className="text-gold-300">Response Time:</strong> We aim to respond within 48 hours
                    </p>
                    <p className="text-white">
                      <strong className="text-gold-300">Alternative Contact:</strong>{' '}
                      <a href="/contact/" className="text-gold-300 hover:text-gold-200 underline">Contact Form</a>
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                  Enforcement & Complaints
                </h2>
                <p className="text-white mb-4">
                  If you are not satisfied with our response to your accessibility concerns, you may contact:
                </p>
                <div className="space-y-4">
                  <div className="border-l-4 border-gold-500 pl-6 py-2">
                    <h4 className="text-lg font-semibold text-gold-300 mb-2">Equality Advisory and Support Service (EASS)</h4>
                    <p className="text-white text-sm mb-2">
                      The EASS gives free advice on discrimination and on your rights under the Equality Act 2010.
                    </p>
                    <p className="text-white text-sm">
                      Website: <a href="https://www.equalityadvisoryservice.com/" target="_blank" rel="noopener noreferrer" 
                                 className="text-gold-300 hover:text-gold-200 underline">
                        equalityadvisoryservice.com
                      </a>
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="mt-12 p-8 bg-jerry-green-800/40 backdrop-blur-sm rounded-xl border border-gold-500/20 text-center">
              <p className="text-parchment-300 text-sm mb-4">
                <strong className="text-gold-300">
                  This accessibility statement was last updated on {lastUpdated}.
                </strong>
              </p>
              <p className="text-parchment-400 text-xs">
                We review and update this statement regularly as we continue to improve our website's accessibility. 
                This statement will be updated as new features are added or accessibility improvements are made.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}