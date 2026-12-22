import { PortableText } from 'next-sanity'
import type { PortableTextBlock, PortableTextComponents } from 'next-sanity'
import ComparisonTable, { type ComparisonTableData } from '@/components/ComparisonTable'
import { blockPlainText, headingSlug } from '@/lib/sanity-text'

// Sanity authors are trusted, but defence-in-depth: a Sanity account
// compromise must not mean clickable javascript: URIs across the Field Manual.
function safeLinkHref(href: string): string {
  const trimmed = href.trim()
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  ) {
    return trimmed
  }
  return '#'
}

export const fieldManualComponents: PortableTextComponents = {
  types: {
    comparisonTable: ({ value }) => (
      <div className="my-8 first:mt-0 last:mb-0">
        <ComparisonTable {...(value as ComparisonTableData)} />
      </div>
    ),
  },
  block: {
    h1: ({ children }) => (
      // The page already owns the canonical <h1>. If a Sanity author starts
      // body content with H1, render it as a styled <div> so we don't ship
      // two H1s in source order (Lighthouse / a11y will flag it).
      <div className="text-2xl font-serif font-bold text-gold-300 mt-10 mb-4 first:mt-0">{children}</div>
    ),
    // Anchored so the contents rail can link to it. scroll-mt clears the
    // sticky header, which would otherwise sit over the heading you jumped to.
    h2: ({ children, value }) => (
      <h2
        id={headingSlug(blockPlainText(value))}
        className="text-2xl font-serif font-bold text-gold-300 mt-10 mb-4 first:mt-0 scroll-mt-24"
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-serif font-bold text-gold-400 mt-8 mb-3 first:mt-0">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-serif font-semibold text-gold-400 mt-6 mb-2 first:mt-0">{children}</h4>
    ),
    normal: ({ children }) => (
      <p className="text-parchment-300 leading-relaxed mb-5 last:mb-0">{children}</p>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="text-white font-semibold">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic">{children}</em>
    ),
    link: ({ value, children }) => {
      const rawHref: unknown = value?.href
      const href = typeof rawHref === 'string' ? safeLinkHref(rawHref) : '#'
      const isExternal = href.startsWith('http://') || href.startsWith('https://')
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-gold-300 hover:text-gold-200 underline decoration-dotted underline-offset-2 hover:decoration-solid transition-colors"
        >
          {children}
        </a>
      )
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="space-y-2 mb-4 last:mb-0">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="space-y-2 mb-4 last:mb-0 list-decimal list-inside">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3">
        <span className="w-2 h-2 bg-gold-400 rounded-full shrink-0 mt-2" aria-hidden="true" />
        <span className="text-parchment-300 leading-relaxed">{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="text-parchment-300 leading-relaxed pl-1">{children}</li>
    ),
  },
}

interface FieldManualPortableTextProps {
  value: PortableTextBlock[]
}

export default function FieldManualPortableText({ value }: FieldManualPortableTextProps) {
  return <PortableText value={value} components={fieldManualComponents} />
}
