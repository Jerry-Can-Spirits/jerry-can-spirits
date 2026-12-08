'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Check if user has dismissed the bar in this session
  useEffect(() => {
    setMounted(true)
    const wasDismissed = sessionStorage.getItem('announcement-dismissed')
    if (wasDismissed) {
      setDismissed(true)
    }
  }, [])

  // Set CSS variable for header offset - taller on mobile for wrapped text
  useEffect(() => {
    if (mounted) {
      const updateHeight = () => {
        const isMobile = window.innerWidth < 640
        document.documentElement.style.setProperty(
          '--announcement-height',
          dismissed ? '0px' : isMobile ? '52px' : '40px'
        )
      }
      updateHeight()
      window.addEventListener('resize', updateHeight)
      return () => window.removeEventListener('resize', updateHeight)
    }
    return () => {
      document.documentElement.style.setProperty('--announcement-height', '0px')
    }
  }, [dismissed, mounted])

  const handleDismiss = () => {
    setDismissed(true)
    sessionStorage.setItem('announcement-dismissed', 'true')
  }

  if (dismissed) return null

  return (
    <div
      data-print-hide
      className="fixed top-0 left-0 right-0 z-60 bg-linear-to-r from-gold-600 via-gold-500 to-gold-600 text-jerry-green-900 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 sm:py-2.5 text-sm min-h-[52px] sm:min-h-[40px]">
          <div className="flex-1 text-center pr-2">
            <Link
              href="/shop/product/jerry-can-spirits-expedition-spiced-rum/"
              className="inline-flex items-center gap-1 sm:gap-2 hover:underline font-medium"
            >
              <span className="text-xs sm:text-sm">
                <span className="font-semibold">Expedition Spiced Rum</span>
                <span className="hidden sm:inline">. Numbered first batch. 700 for general release</span>
                <span className="mx-1 sm:mx-2">|</span>
                <span>Shipping now</span>
              </span>
              <span className="font-semibold underline underline-offset-2 text-xs sm:text-sm whitespace-nowrap">
                Shop Now
              </span>
            </Link>
          </div>
          <button
            onClick={handleDismiss}
            className="p-1.5 hover:bg-jerry-green-900/10 rounded-sm transition-colors shrink-0"
            aria-label="Dismiss announcement"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
