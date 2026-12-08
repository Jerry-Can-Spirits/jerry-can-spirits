import type { Poster, PosterStyle } from '@/lib/trade-portal/posters'

// The colours are literal on purpose. A poster carries its own ground, so it
// must not pick up the band palette, which recolours text and panels by token.
const STYLES: Record<PosterStyle, { ground: string; headline: string; label: string; body: string }> = {
  black: {
    ground: 'bg-[#111111]',
    headline: 'text-[#f1e7d0]',
    label: 'text-[#d4a64a]',
    body: 'text-[#f1e7d0]',
  },
  green: {
    ground: "bg-[#1a442e] bg-[url('/images/topography.svg')] bg-cover bg-center",
    headline: 'text-[#d4a64a]',
    label: 'text-[#f1e7d0]',
    body: 'text-[#f1e7d0]',
  },
}

// Type is sized in container units, so the sheet reads the same on a phone
// preview and on an A4 page.
export function PosterSheet({ poster, style }: { poster: Poster; style: PosterStyle }) {
  const s = STYLES[style]
  return (
    <div className="@container w-full print:w-[210mm]">
      <div
        className={`${s.ground} aspect-[210/297] w-full overflow-hidden flex flex-col items-center justify-between text-center px-[8cqw] py-[9cqw] print:aspect-auto print:h-[296mm] print:break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]`}
      >
        <p className={`${s.label} text-[2cqw] font-semibold uppercase tracking-[0.5em]`}>Jerry Can Spirits</p>

        <div>
          <h1 className={`${s.headline} font-serif font-bold text-[6.3cqw] leading-[1.3]`}>
            {poster.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <div className="mx-auto mt-[5cqw] mb-[5cqw] h-[0.5cqw] w-[9cqw] bg-[#d4a64a]" />
          <p className={`${s.body} font-serif italic text-[3.2cqw] leading-[1.45]`}>
            {poster.strap.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <div>
          <p className={`${s.body} text-[2cqw] uppercase tracking-[0.2em] mb-[1cqw]`}>{poster.product}</p>
          {poster.details.map((line) => (
            <p key={line} className={`${s.body} text-[1.75cqw] leading-[1.6] opacity-90`}>
              {line}
            </p>
          ))}
          <p className="text-[#d4a64a] text-[2.1cqw] font-semibold uppercase tracking-[0.25em] mt-[5cqw]">{poster.call}</p>
        </div>

        <div>
          {poster.foot.map((line) => (
            <p key={line} className={`${s.body} text-[1.25cqw] leading-[1.6] opacity-75`}>
              {line}
            </p>
          ))}
          <p className={`${s.body} text-[1.5cqw] tracking-[0.15em] mt-[1.2cqw]`}>jerrycanspirits.co.uk</p>
        </div>
      </div>
    </div>
  )
}
