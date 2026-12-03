import Image from 'next/image'
import Link from 'next/link'
import { PRIMARY_BUTTON } from '@/lib/trade-portal/button-styles'
import type { TradeResource } from '@/lib/trade-portal/resources'

interface Props {
  resource: TradeResource
}

export function ResourceCard({ resource }: Props) {
  const href =
    resource.kind === 'pdf'
      ? `/api/trade/resources/${encodeURIComponent(resource.slug)}`
      : resource.kind === 'image'
        ? resource.src
        : resource.href
  const label =
    resource.kind === 'pdf' ? 'Download PDF' : resource.kind === 'image' ? 'Open full size' : 'Open guide'

  return (
    <article className="bg-jerry-green-800/40 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20 flex flex-col gap-3">
      {resource.kind === 'image' && (
        <div className="relative h-56 rounded-lg overflow-hidden border border-gold-500/10">
          <Image src={resource.src} alt={resource.alt} fill className="object-cover" sizes="(min-width: 640px) 400px, 100vw" />
        </div>
      )}
      <h3 className="text-xl font-serif font-bold text-white">{resource.title}</h3>
      <p className="text-sm text-parchment-300 leading-relaxed grow">{resource.description}</p>
      <div>
        {resource.kind === 'image' ? (
          <a href={href} className={PRIMARY_BUTTON} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ) : (
          <Link href={href} className={PRIMARY_BUTTON} prefetch={false}>
            {label}
          </Link>
        )}
      </div>
    </article>
  )
}
