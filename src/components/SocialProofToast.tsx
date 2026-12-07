'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { isPourIqAppRoute } from '@/lib/trade-portal/nav'

interface OrderData {
  bottleCount: number
}

export default function SocialProofToast() {
  const [data, setData] = useState<OrderData | null>(null)
  const [visible, setVisible] = useState(false)
  const [dismissing, setDismissing] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (isPourIqAppRoute(pathname)) return
    if (sessionStorage.getItem('social_proof_seen')) return

    const timer = setTimeout(async () => {
      try {
        const res = await fetch('/api/recent-orders', { cache: 'no-cache' })
        const json: OrderData | null = await res.json()
        if (!json) return

        setData(json)
        setVisible(true)
        sessionStorage.setItem('social_proof_seen', 'true')

        setTimeout(() => dismiss(), 6000)
      } catch {
        // Silently fail — not critical
      }
    }, 12000)

    return () => clearTimeout(timer)
  }, [pathname])

  function dismiss() {
    setDismissing(true)
    sessionStorage.setItem('social_proof_seen', 'true')
    setTimeout(() => setVisible(false), 300)
  }

  if (!visible || !data || isPourIqAppRoute(pathname)) return null

  const bottles = data.bottleCount
  const label = bottles === 1 ? 'bottle' : 'bottles'

  return (
    <div
      role="status"
      aria-live="polite"
      // bottom-24, not bottom-4: the Klaviyo First Pour teaser tab owns the
      // bottom-left corner on every page and sat on top of this toast. The
      // toast rides one lane above it. Bottom-right is not an escape - the
      // BackToTop button lives there on long pages.
      data-print-hide
      className={`fixed bottom-24 left-4 right-4 sm:right-auto sm:max-w-sm z-40 rounded-lg border border-gold-500/20 bg-jerry-green-800 p-4 shadow-xl ${
        dismissing ? 'toast-fade-out' : 'toast-slide-in'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />

        <p className="flex-1 text-sm text-parchment-100">
          <span className="font-semibold text-gold-400">{bottles} {label}</span> of Expedition
          Spiced Rum ordered in the last 24 hours
        </p>

        <button
          onClick={dismiss}
          className="shrink-0 text-parchment/40 hover:text-parchment transition-colors"
          aria-label="Dismiss notification"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  )
}
