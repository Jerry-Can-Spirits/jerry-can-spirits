import Link from 'next/link'
import { requireTradeSession } from '@/lib/trade-portal/session-check'
import { TRADE_RESOURCES, TRADE_RESOURCE_SECTIONS } from '@/lib/trade-portal/resources'
import { TRADE_LOGO_DOWNLOADS, TRADE_PHOTOS } from '@/lib/media-assets'
import { ResourceCard } from '@/components/trade-portal/ResourceCard'
import { DownloadCard } from '@/components/media'
import ScrollRow from '@/components/ScrollRow'

export const dynamic = 'force-dynamic'

const ASSET_SECTIONS = [
  {
    id: 'logos',
    title: 'Logos',
    intro: 'For menus, boards and posts that name us. Use them as supplied: do not redraw, recolour or stretch them.',
    cards: TRADE_LOGO_DOWNLOADS,
  },
  {
    id: 'photographs',
    title: 'Photographs',
    intro: 'For your menus, screens and social posts.',
    cards: TRADE_PHOTOS.map((p) => ({ title: p.title, previewImage: p.src, previewAlt: p.alt, formats: p.downloads })),
  },
]

const SECTION_HEADING = 'text-2xl font-serif font-bold text-white mb-2'
const SECTION_INTRO = 'text-parchment-300 text-sm leading-relaxed mb-6'

export default async function TradeResourcesPage() {
  await requireTradeSession()

  return (
    <section className="band-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <Link href="/trade/landing" className="text-sm text-parchment-400 hover:text-parchment-200">← Trade Hub</Link>
        <div className="inline-block px-4 py-2 bg-jerry-green-800/60 backdrop-blur-sm rounded-full border border-gold-500/30 mt-3 mb-6">
          <span className="text-gold-300 text-sm font-semibold uppercase tracking-widest">Trade Portal</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">Trade resources</h1>
        <p className="text-parchment-300 text-base leading-relaxed mb-6">
          Downloads for your bar. Print, pin up, hand to your team. More will be added as we build them.
        </p>

        <nav aria-label="Sections" className="flex flex-wrap gap-2 mb-12">
          {[...TRADE_RESOURCE_SECTIONS, ...ASSET_SECTIONS].map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-4 py-2 rounded-full bg-jerry-green-800/60 backdrop-blur-sm border border-gold-500/30 text-sm font-medium text-parchment-200 hover:border-gold-500/60 hover:text-white transition-colors"
            >
              {s.title}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-14">
          {TRADE_RESOURCE_SECTIONS.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-24">
              <h2 id={`${s.id}-heading`} className={SECTION_HEADING}>{s.title}</h2>
              <p className={SECTION_INTRO}>{s.intro}</p>
              <ScrollRow
                always
                ariaLabel={s.title}
                items={TRADE_RESOURCES.filter((r) => r.section === s.id).map((r) => (
                  <div key={r.slug} className="grid h-full">
                    <ResourceCard resource={r} />
                  </div>
                ))}
              />
            </section>
          ))}
          {ASSET_SECTIONS.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="scroll-mt-24">
              <h2 id={`${s.id}-heading`} className={SECTION_HEADING}>{s.title}</h2>
              <p className={SECTION_INTRO}>{s.intro}</p>
              <ScrollRow
                always
                ariaLabel={s.title}
                items={s.cards.map((c) => (
                  <div key={c.title} className="grid h-full">
                    <DownloadCard {...c} />
                  </div>
                ))}
              />
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
