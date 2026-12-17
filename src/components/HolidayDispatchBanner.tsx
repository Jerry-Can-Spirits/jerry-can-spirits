'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { holidayDispatchLine } from '@/lib/delivery'

// The holiday dispatch line above the homepage hero, decided in the browser
// so a cached page is never a day out. Renders nothing outside a closure
// window (see HOLIDAY_CLOSURES in lib/delivery.ts).
export default function HolidayDispatchBanner() {
  const [line, setLine] = useState<string | null>(null)

  useEffect(() => {
    setLine(holidayDispatchLine())
  }, [])

  if (!line) return null
  return (
    <div className="border-b border-gold-500/40 bg-gold-500/10 text-gold-300">
      <p className="mx-auto max-w-7xl px-4 py-2.5 text-center text-sm leading-snug sm:px-6 lg:px-8">
        {line}{' '}
        <Link
          href="/shipping-returns/#holiday-dates"
          className="ml-1 whitespace-nowrap font-semibold underline underline-offset-2 hover:text-gold-200"
        >
          Holiday dates
        </Link>
      </p>
    </div>
  )
}
