import type { Poster, PosterFace, PosterFormat, PosterStyle } from '@/lib/trade-portal/posters'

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

const INK = '[print-color-adjust:exact] [-webkit-print-color-adjust:exact]'

// Type is sized in --u, a share of the sheet's width, so a piece reads the same
// on a phone preview and on paper. A smaller face takes a smaller unit, and
// its small print a larger multiple, so the foot never drops below about 7pt.
const FACE: Record<Exclude<PosterFormat, 'strip'>, { unit: string; pad: string; foot: string }> = {
  a4: { unit: '[--u:1cqw]', pad: 'px-[8cqw] py-[9cqw]', foot: 'text-[length:calc(var(--u)*1.25)]' },
  tent: { unit: '[--u:0.6cqw]', pad: 'px-[6cqw] py-[4cqw]', foot: 'text-[length:calc(var(--u)*2.1)]' },
  a6: { unit: '[--u:0.5cqw]', pad: 'px-[4cqw] py-[4cqw]', foot: 'text-[length:calc(var(--u)*2.4)]' },
}

function Face({
  face,
  foot,
  style,
  format,
}: {
  face: PosterFace
  foot: string[]
  style: PosterStyle
  format: Exclude<PosterFormat, 'strip'>
}) {
  const s = STYLES[style]
  const f = FACE[format]
  const priced = face.rows?.some((r) => r.priceBox) ?? false
  // A long line takes a smaller size so it stays on one row of an upright face.
  const longest = Math.max(...face.headline.map((line) => line.length))
  const headlineSize =
    format !== 'tent' && longest > 24 ? 'text-[length:calc(var(--u)*5)]' : 'text-[length:calc(var(--u)*6.3)]'
  return (
    <div
      className={`${s.ground} ${f.unit} ${f.pad} ${INK} h-full w-full overflow-hidden flex flex-col items-center justify-between text-center`}
    >
      <p className={`${s.label} text-[length:calc(var(--u)*2)] font-semibold uppercase tracking-[0.5em]`}>
        Jerry Can Spirits
      </p>

      <div className="w-full">
        <p className={`${s.headline} font-serif font-bold ${headlineSize} leading-[1.3]`}>
          {face.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        {(face.strap || face.rows || face.writeIn) && (
          <div className="mx-auto my-[calc(var(--u)*4)] h-[calc(var(--u)*0.5)] w-[calc(var(--u)*9)] bg-[#d4a64a]" />
        )}
        {face.strap && (
          <p className={`${s.body} font-serif italic text-[length:calc(var(--u)*3.2)] leading-[1.45]`}>
            {face.strap.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        )}
        {face.rows && (
          <ul
            className={`${s.body} mx-auto mt-[calc(var(--u)*4)] flex w-full max-w-[calc(var(--u)*120)] flex-col gap-[calc(var(--u)*2.2)] ${priced ? 'text-left' : ''}`}
          >
            {face.rows.map((row) => (
              <li key={row.label} className={priced ? 'flex items-center justify-between gap-[calc(var(--u)*4)]' : ''}>
                <div>
                  <p className="whitespace-pre-wrap text-[length:calc(var(--u)*3.1)] font-semibold leading-[1.35]">
                    {row.label}
                  </p>
                  {row.text && (
                    <p className="text-[length:calc(var(--u)*2.3)] leading-[1.4] opacity-90">{row.text}</p>
                  )}
                </div>
                {row.priceBox && (
                  <div
                    aria-hidden="true"
                    className={`${INK} h-[calc(var(--u)*8)] w-[calc(var(--u)*18)] shrink-0 rounded-[calc(var(--u)*0.8)] bg-[#f1e7d0]`}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
        {face.writeIn && (
          <div className="mt-[calc(var(--u)*6)]">
            <p className={`${s.label} text-[length:calc(var(--u)*2)] font-semibold uppercase tracking-[0.3em]`}>
              {face.writeIn}
            </p>
            <div
              aria-hidden="true"
              className={`${INK} mx-auto mt-[calc(var(--u)*2)] h-[calc(var(--u)*13)] w-[calc(var(--u)*64)] rounded-[calc(var(--u)*1)] bg-[#f1e7d0]`}
            />
          </div>
        )}
      </div>

      {(face.product || face.details || face.call) && (
        <div>
          {face.product && (
            <p className={`${s.body} text-[length:calc(var(--u)*2)] uppercase tracking-[0.2em] mb-[calc(var(--u)*1)]`}>
              {face.product}
            </p>
          )}
          {face.details?.map((line) => (
            <p key={line} className={`${s.body} text-[length:calc(var(--u)*1.9)] leading-[1.6] opacity-90`}>
              {line}
            </p>
          ))}
          {face.call && (
            <p className="text-[#d4a64a] text-[length:calc(var(--u)*2.1)] font-semibold uppercase tracking-[0.25em] mt-[calc(var(--u)*3)]">
              {face.call}
            </p>
          )}
        </div>
      )}

      <div>
        {face.upsideDown && (
          <p className={`${s.body} ${f.foot} rotate-180 leading-[1.5] mb-[calc(var(--u)*2)]`}>{face.upsideDown}</p>
        )}
        {foot.map((line) => (
          <p key={line} className={`${s.body} ${f.foot} leading-[1.5] opacity-75`}>
            {line}
          </p>
        ))}
        <p className={`${s.body} ${f.foot} tracking-[0.15em] mt-[calc(var(--u)*1)]`}>jerrycanspirits.co.uk</p>
      </div>
    </div>
  )
}

const STRIPS = [0, 1, 2, 3, 4]
const CARDS = [0, 1, 2, 3]

// One A4 sheet. What goes on it depends on the format: a poster, a tent card
// with its top face upside down, five strips, or four cards.
export function PosterSheet({ poster, style }: { poster: Poster; style: PosterStyle }) {
  const s = STYLES[style]
  const [first, second = first] = poster.faces
  return (
    <div className="@container w-full print:w-[210mm]">
      <div className="aspect-[210/297] w-full overflow-hidden bg-white outline outline-2 outline-[#d4a64a] shadow-2xl shadow-black/60 print:aspect-auto print:h-[296mm] print:break-inside-avoid print:outline-0 print:shadow-none">
        {poster.format === 'a4' && <Face face={first} foot={poster.foot} style={style} format="a4" />}

        {poster.format === 'tent' && (
          <div className="flex h-full flex-col">
            <div className="h-1/2 rotate-180">
              <Face face={first} foot={poster.foot} style={style} format="tent" />
            </div>
            <div className="h-1/2">
              <Face face={second} foot={poster.foot} style={style} format="tent" />
            </div>
          </div>
        )}

        {poster.format === 'a6' && (
          <div className="grid h-full grid-cols-2 grid-rows-2">
            {CARDS.map((i) => (
              <div key={i} className="border-[0.5px] border-dashed border-[#888888]">
                <Face face={first} foot={poster.foot} style={style} format="a6" />
              </div>
            ))}
          </div>
        )}

        {poster.format === 'strip' &&
          STRIPS.map((i) => (
            <div
              key={i}
              className={`${s.ground} ${INK} aspect-[210/50] w-full flex flex-col items-center justify-center text-center px-[4cqw] border-b border-dashed border-[#888888]`}
            >
              <p className={`${s.headline} font-serif font-bold text-[length:3.1cqw] leading-[1.3]`}>
                {first.headline.join(' ')}
              </p>
              <p className={`${s.body} text-[length:1.25cqw] tracking-[0.1em] opacity-75 mt-[1.2cqw]`}>
                Jerry Can Spirits · {poster.foot.join(' ')}
              </p>
            </div>
          ))}
      </div>
    </div>
  )
}
