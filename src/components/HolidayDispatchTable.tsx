'use client'

import { useEffect, useState } from 'react'
import { holidayDispatchTable } from '@/lib/delivery'

// The holiday dispatch dates in the shipping policy, decided in the browser
// like the homepage line, so the policy never shows a past year's dates.
// The homepage line links here by #holiday-dates.
export default function HolidayDispatchTable() {
  const [table, setTable] = useState<ReturnType<typeof holidayDispatchTable>>(null)

  useEffect(() => {
    setTable(holidayDispatchTable())
  }, [])

  // The table only exists after mount, too late for the browser's own jump
  // to #holiday-dates, so scroll here once it has rendered.
  useEffect(() => {
    if (table && window.location.hash === '#holiday-dates') {
      document.getElementById('holiday-dates')?.scrollIntoView({ block: 'start' })
    }
  }, [table])

  if (!table) return null
  return (
    <div id="holiday-dates" className="scroll-mt-28">
      <h3 className="text-xl font-serif font-semibold text-gold-300 mt-6 mb-3">{table.heading}</h3>
      <div className="overflow-x-auto rounded-lg border border-gold-500/20 bg-jerry-green-800/40 mb-4">
        <table className="w-full text-left text-white">
          <thead>
            <tr className="border-b border-gold-500/20 text-gold-300">
              <th scope="col" className="px-4 py-3 font-semibold">When</th>
              <th scope="col" className="px-4 py-3 font-semibold">What happens</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.when} className="border-b border-gold-500/10 last:border-b-0">
                <td className="px-4 py-3 align-top">{row.when}</td>
                <td className="px-4 py-3 align-top">{row.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
