import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import SectionHeading from '@/components/SectionHeading'
import { baseOpenGraph } from '@/lib/og'

export const metadata: Metadata = {
  title: "Careers - Join Our Team",
  description: "Career opportunities at Jerry Can Spirits. Not currently hiring, but if you want to join a veteran-owned British spirits company, we'd like to hear from you.",
  alternates: {
    canonical: 'https://jerrycanspirits.co.uk/careers/',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Careers | Jerry Can Spirits®',
    description: "Career opportunities at Jerry Can Spirits. Not currently hiring, but if you want to join a veteran-owned British spirits company, we'd like to hear from you.",
    url: 'https://jerrycanspirits.co.uk/careers/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Careers() {
  return (
    <main>
      {/* Header */}
      <section className="band-dark pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Careers' },
            ]}
            className="mb-8"
          />
          <SectionHeading
            as="h1"
            eyebrow="Careers"
            intro="A small team making spirits we're proud of"
          >
            Work With Us
          </SectionHeading>
        </div>
      </section>

      <section className="band-light py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-8 border border-gold-500/20 text-center">
              <div className="max-w-2xl mx-auto">
                <div className="mb-6">
                  <svg className="w-20 h-20 mx-auto text-gold-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-serif font-bold text-white mb-4">
                  Not Currently Hiring
                </h2>
                <p className="text-white text-lg leading-relaxed mb-6">
                  We're not actively recruiting at this time. We're a small outfit still finding our feet, and we want to get the rum right before we start growing the team.
                </p>
                <p className="text-parchment-300 leading-relaxed">
                  However, if you think you could contribute something, we'd like to hear from you.
                </p>
              </div>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Armed Forces Community Recruitment Statement
              </h2>
              <p className="text-white mb-4 leading-relaxed">
                No member of the Armed Forces community will be unfairly disadvantaged in our recruitment and selection. That community includes serving personnel, Reservists, veterans, Service leavers, Service spouses and partners, and Cadet Force Adult Volunteers.
              </p>
              <p className="text-white mb-6 leading-relaxed">
                We go further. We actively recruit from the Armed Forces community. The company is veteran founded, and the directors know first-hand what service builds.
              </p>
              <div className="grid grid-cols-2 gap-3 max-w-md mb-4">
                <Link
                  href="/armed-forces-covenant/"
                  className="flex h-20 items-center justify-center rounded-lg bg-white px-3 transition-shadow hover:shadow-lg"
                  aria-label="Armed Forces Covenant signatory"
                >
                  <Image src="/images/AFC_POSITIVE_RGB.png" alt="Armed Forces Covenant signatory" width={150} height={100} className="h-14 w-auto object-contain" loading="lazy" />
                </Link>
                <Link
                  href="/armed-forces-covenant/"
                  className="flex h-20 items-center justify-center rounded-lg bg-white px-3 transition-shadow hover:shadow-lg"
                  aria-label="Defence Employer Recognition Scheme Bronze Award"
                >
                  <Image src="/images/ERS_Bronze_Banner.webp" alt="Defence Employer Recognition Scheme Bronze Award" width={300} height={100} className="h-14 w-auto object-contain" loading="lazy" />
                </Link>
              </div>
              <p className="text-white mb-6 leading-relaxed">
                We signed the Armed Forces Covenant in September 2025 and hold the Defence Employer Recognition Scheme Bronze award.{' '}
                <Link href="/armed-forces-covenant/" className="text-gold-300 hover:text-gold-200 underline">Read our Covenant pledge</Link>.
              </p>
              <div className="bg-gold-900/20 backdrop-blur-sm rounded-lg p-6 border border-gold-500/30 mb-6">
                <h3 className="text-lg font-semibold text-gold-300 mb-3">What It Means in Practice</h3>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li>Any serving member of the Armed Forces, Reservist, veteran, or Service spouse or partner who meets the essential criteria for a role is guaranteed an interview.</li>
                  <li>Every application form asks whether the applicant is serving, a Reservist, a veteran, or a Service spouse or partner, so the guarantee can be applied.</li>
                  <li>Military experience is treated as relevant experience. We assess CVs on transferable skills, not on civilian job titles alone.</li>
                  <li>Career gaps or non-linear histories that come from Service life, including a partner&apos;s postings, are never marked down.</li>
                  <li>Reserve service or Cadet Force Adult Volunteer commitments declared at application are welcomed. They have no negative bearing on selection.</li>
                  <li>
                    Our{' '}
                    <Link href="/about/team/danny-hughes/" className="text-gold-300 hover:text-gold-200 underline">Armed Forces Champion</Link>{' '}
                    can advise on any recruitment and may sit on an interview panel.
                  </li>
                </ul>
              </div>
              <h3 className="text-lg font-semibold text-gold-300 mb-3">Where We Advertise</h3>
              <p className="text-white mb-4 leading-relaxed">
                Every role we recruit for is registered and advertised with the Career Transition Partnership, advertised on Forces Families Jobs, and carries the Armed Forces Covenant and Employer Recognition Scheme marks on the advert and on this page.
              </p>
              <p className="text-parchment-300 leading-relaxed">
                Questions go to our Armed Forces Champion, Danny Hughes, or to any director.
              </p>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                About Jerry Can Spirits®
              </h2>
              <p className="text-white mb-4 leading-relaxed">
                Jerry Can Spirits® is a small British spirits company founded by Royal Signals veterans. We&apos;re focused on making quality spirits and building something we&apos;re proud of – no shortcuts, no compromises.
              </p>
              <div className="bg-gold-900/20 backdrop-blur-sm rounded-lg p-6 border border-gold-500/30">
                <h3 className="text-lg font-semibold text-gold-300 mb-3">What We Care About</h3>
                <ul className="list-disc list-inside text-white space-y-2">
                  <li><strong className="text-gold-300">Quality:</strong> Getting it right matters more than getting it fast</li>
                  <li><strong className="text-gold-300">Honesty:</strong> Straight-talking, no corporate waffle</li>
                  <li><strong className="text-gold-300">Learning:</strong> We&apos;re still figuring things out and that&apos;s fine</li>
                  <li><strong className="text-gold-300">Teamwork:</strong> We look after the people we work with</li>
                </ul>
              </div>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Future Opportunities
              </h2>
              <p className="text-white mb-4 leading-relaxed">
                As we grow, we'll be looking for talented individuals in areas such as:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-4 border border-gold-500/20">
                  <h3 className="text-lg font-semibold text-gold-300 mb-2">Sales & Marketing</h3>
                  <p className="text-white text-sm">
                    Brand ambassadors, digital marketing, and sales professionals who can help us reach new audiences.
                  </p>
                </div>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-4 border border-gold-500/20">
                  <h3 className="text-lg font-semibold text-gold-300 mb-2">Operations</h3>
                  <p className="text-white text-sm">
                    Supply chain, logistics, and operations specialists to support our growth.
                  </p>
                </div>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-4 border border-gold-500/20">
                  <h3 className="text-lg font-semibold text-gold-300 mb-2">Product Development</h3>
                  <p className="text-white text-sm">
                    Spirits product developers to create new expressions.
                  </p>
                </div>
                <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-4 border border-gold-500/20">
                  <h3 className="text-lg font-semibold text-gold-300 mb-2">Customer Experience</h3>
                  <p className="text-white text-sm">
                    Customer service professionals dedicated to delivering exceptional experiences.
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
                Stay Connected
              </h2>
              <p className="text-white mb-4 leading-relaxed">
                Interested in joining us when we start hiring? We'd love to hear from you.
              </p>
              <div className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
                <h3 className="text-lg font-semibold text-gold-300 mb-4">Get in Touch</h3>
                <div className="space-y-3">
                  <p className="text-white">
                    <strong className="text-gold-300">Email:</strong>{' '}
                    <a href="mailto:careers@jerrycanspirits.co.uk" className="text-gold-300 hover:text-gold-200 underline">
                      careers@jerrycanspirits.co.uk
                    </a>
                  </p>
                  <p className="text-white text-sm">
                    Send us your CV and a brief introduction. We'll keep your details on file and reach out when opportunities arise that match your skills and experience.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-jerry-green-800/40 backdrop-blur-sm rounded-lg p-6 border border-gold-500/20">
              <h2 className="text-2xl font-serif font-bold text-white mb-4 pb-2 border-b border-gold-500/20">
                Follow Our Journey
              </h2>
              <p className="text-white mb-4 leading-relaxed">
                Want to stay updated on our progress and be first to know about career opportunities?
              </p>
              <div className="space-y-3">
                <p className="text-white">
                  • Subscribe to our newsletter on the{' '}
                  <a href="/" className="text-gold-300 hover:text-gold-200 underline">homepage</a>
                </p>
                <p className="text-white">
                  • Follow us on social media (links in the footer)
                </p>
                <p className="text-white">
                  • Check back here for updates on open positions
                </p>
              </div>
            </section>
          </div>

          {/* Footer CTA */}
          <div className="mt-12 p-8 bg-linear-to-r from-jerry-green-800/60 to-gold-900/40 backdrop-blur-sm rounded-xl border border-gold-500/30 text-center">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Questions About Careers?
            </h3>
            <p className="text-parchment-300 mb-6">
              We're happy to answer any questions about working at Jerry Can Spirits®
            </p>
            <a
              href="mailto:careers@jerrycanspirits.co.uk"
              className="inline-block px-8 py-3 bg-gold-500 hover:bg-gold-600 text-jerry-green-900 font-semibold rounded-lg transition-colors duration-200"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
