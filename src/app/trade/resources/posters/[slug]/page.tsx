import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireTradeSession } from '@/lib/trade-portal/session-check'
import { PosterSheet } from '@/components/trade-portal/PosterSheet'
import { PrintButton } from '@/components/trade-portal/PrintButton'
import { POSTER_FORMATS, POSTER_STYLES, findPoster, type PosterStyle } from '@/lib/trade-portal/posters'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ style?: string }>
}

const PILL =
  'px-4 py-2 rounded-full bg-jerry-green-800/60 backdrop-blur-sm border text-sm font-medium transition-colors'

export default async function TradePosterPage({ params, searchParams }: Props) {
  await requireTradeSession()
  const { slug } = await params
  const poster = findPoster(slug)
  if (!poster) notFound()
  const style: PosterStyle = (await searchParams).style === 'green' ? 'green' : 'black'
  const format = POSTER_FORMATS[poster.format]

  return (
    <section className="poster-page band-dark min-h-screen print:bg-white print:bg-none print:min-h-0">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 print:p-0 print:max-w-none print:mx-0">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
          <Link href="/trade/resources/#print" className="text-sm text-parchment-400 hover:text-parchment-200">
            ← Trade resources
          </Link>
          <PrintButton />
        </div>

        <div className="mb-5 print:hidden">
          <p className="text-xs uppercase tracking-widest text-gold-300 mb-1">{format.label}</p>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-white">{poster.title}</h1>
        </div>

        <nav aria-label="Poster style" className="flex flex-wrap gap-2 mb-4 print:hidden">
          {POSTER_STYLES.map((s) => (
            <Link
              key={s.value}
              href={`/trade/resources/posters/${poster.slug}/?style=${s.value}`}
              aria-current={s.value === style ? 'page' : undefined}
              className={`${PILL} ${
                s.value === style
                  ? 'border-gold-400 text-white'
                  : 'border-gold-500/30 text-parchment-200 hover:border-gold-500/60 hover:text-white'
              }`}
            >
              {s.label}
            </Link>
          ))}
        </nav>

        <p className="text-sm leading-relaxed text-parchment-300 mb-6 print:hidden">{format.help}</p>

        <PosterSheet poster={poster} style={style} />
      </div>
    </section>
  )
}
