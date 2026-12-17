import { describe, expect, it } from 'vitest'
import { HOLIDAY_CLOSURES, holidayDispatchLine, holidayDispatchTable } from '@/lib/delivery'

const at = (iso: string) => new Date(iso)

describe('holidayDispatchLine', () => {
  it('shows nothing before the first closure window opens', () => {
    expect(holidayDispatchLine(at('2026-11-15T23:59:59Z'))).toBeNull()
  })

  it('gives the Christmas order-by line until 3pm on the last order day', () => {
    expect(holidayDispatchLine(at('2026-12-01T10:00:00Z'))).toBe(
      'Order by 3pm Friday 18 December for delivery before Christmas.',
    )
    expect(holidayDispatchLine(at('2026-12-18T14:59:59Z'))).toMatch(/^Order by 3pm Friday 18 December/)
  })

  it('switches at exactly 3pm on the last order day', () => {
    expect(holidayDispatchLine(at('2026-12-18T15:00:00Z'))).toMatch(/^Too late for Christmas by post/)
  })

  it('gives the last dispatch time until 3pm on 23 December', () => {
    expect(holidayDispatchLine(at('2026-12-21T10:00:00Z'))).toContain('3pm on Wednesday 23 December')
    expect(holidayDispatchLine(at('2026-12-23T14:59:59Z'))).toContain('3pm on Wednesday 23 December')
  })

  it('covers the Christmas closure, the two open days and the New Year closure', () => {
    expect(holidayDispatchLine(at('2026-12-23T15:00:00Z'))).toBe(
      'We are closed until Sunday 27 December. Orders placed now go out that day.',
    )
    expect(holidayDispatchLine(at('2026-12-25T10:00:00Z'))).toContain('Sunday 27 December')
    expect(holidayDispatchLine(at('2026-12-27T10:00:00Z'))).toMatch(/^Dispatching Sunday 27 and Monday 28 December/)
    expect(holidayDispatchLine(at('2026-12-28T14:59:59Z'))).toMatch(/^Dispatching/)
    expect(holidayDispatchLine(at('2026-12-28T15:00:00Z'))).toBe(
      'We are closed until Monday 4 January. Orders placed now go out that day.',
    )
    expect(holidayDispatchLine(at('2027-01-03T23:59:59Z'))).toContain('Monday 4 January')
  })

  it('never mentions the dates Callum ruled out', () => {
    for (const closure of HOLIDAY_CLOSURES) {
      const copy = [...closure.phases.map((p) => p.line), ...closure.rows.flatMap((r) => [r.when, r.what])].join(' ')
      expect(copy).not.toMatch(/until Thursday 24 December|from Tuesday 29 December|Thursday 31 December|Tracked 24/)
    }
  })

  it('shows nothing once normal service resumes', () => {
    expect(holidayDispatchLine(at('2027-01-04T00:00:00Z'))).toBeNull()
  })
})

describe('holidayDispatchTable', () => {
  it('is hidden outside the window', () => {
    expect(holidayDispatchTable(at('2026-11-15T23:59:59Z'))).toBeNull()
    expect(holidayDispatchTable(at('2027-01-04T00:00:00Z'))).toBeNull()
  })

  it('gives the heading and six rows inside the window', () => {
    const table = holidayDispatchTable(at('2026-12-20T10:00:00Z'))
    expect(table?.heading).toBe('Christmas and New Year dispatch')
    expect(table?.rows).toHaveLength(6)
  })
})

describe('holiday copy', () => {
  it('uses no em dashes or exclamation marks', () => {
    for (const closure of HOLIDAY_CLOSURES) {
      const copy = [closure.heading, ...closure.phases.map((p) => p.line), ...closure.rows.flatMap((r) => [r.when, r.what])]
      for (const text of copy) expect(text).not.toMatch(/[—!]/)
    }
  })
})
