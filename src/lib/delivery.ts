// Single source of truth for the delivery promise. Custom Spirit Co dispatches
// same day for orders placed before 3pm on a working day, and Royal Mail
// Tracked 48 has delivered within two working days of dispatch since launch.
// The site stated 3 to 5 business days in four places (the shipping page, the
// FAQ, the complaints page and the product page); each said something
// different from the others and all of them undersold the service. Ruled
// 24 Sep 2026. Change it here, nowhere else.
export const DISPATCH_CUTOFF_LABEL = '3pm'
export const DELIVERY_WINDOW_LABEL = '1 to 2 working days'

/** Short form for a trust strip or a bullet. */
export const DELIVERY_PROMISE = `Order by ${DISPATCH_CUTOFF_LABEL}, delivered in ${DELIVERY_WINDOW_LABEL}`

/** Full form for policy copy and FAQ answers. */
export const DELIVERY_PROMISE_SENTENCE = `Orders placed before ${DISPATCH_CUTOFF_LABEL} on a working day are dispatched the same day and delivered within ${DELIVERY_WINDOW_LABEL}. Orders placed at the weekend are dispatched on the next working day.`

// Christmas. The working-days promise stops meaning anything around the 19th
// of December, and in 2026 the shipping page said nothing about it while two
// scheduled emails pointed at it for "last order dates" (Audit B, 3 Oct
// 2026). The last order date is the fulfilment partner's last dispatch day
// against Royal Mail's last Tracked 48 posting date, and it changes every
// year. It is null until it is known; while null the line renders nowhere.
// Set `lastOrderDate` to the day itself as an ISO date and the line appears
// from `showFrom` and disappears on its own the day after the cut-off.
// 2026: Royal Mail's last Tracked 48 posting date is Saturday 19 December;
// our partner dispatches on working days before 3pm, so the last order is
// Friday 18 December. Set 10 Nov from the Royal Mail date, ahead of the
// partner confirming their own last dispatch day. If they close earlier,
// bring it forward here and in the 11 Dec email.
export const CHRISTMAS_CUTOFF = {
  lastOrderDate: '2026-12-18' as string | null,
  showFrom: '2026-11-16',
}

/** The line to show, or null outside the window or while the date is unset. */
export function christmasCutoffLine(now = new Date()): string | null {
  const { lastOrderDate, showFrom } = CHRISTMAS_CUTOFF
  if (!lastOrderDate) return null
  const today = now.toISOString().slice(0, 10)
  if (today < showFrom || today > lastOrderDate) return null
  const day = new Date(`${lastOrderDate}T12:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/London',
  })
  return `Order by ${DISPATCH_CUTOFF_LABEL} on ${day} for delivery before Christmas`
}

/**
 * After the last order date and up to Christmas Eve, the post can no longer
 * make it but a scheduled gift card can. Null outside that window or while the
 * date is unset. The gift card must be live before the date is set.
 */
export function christmasGiftCardLine(now = new Date()): string | null {
  const { lastOrderDate } = CHRISTMAS_CUTOFF
  if (!lastOrderDate) return null
  const today = now.toISOString().slice(0, 10)
  const christmasEve = `${lastOrderDate.slice(0, 4)}-12-24`
  if (today <= lastOrderDate || today > christmasEve) return null
  return 'Too late for the post. Not for a gift card. Choose Christmas Day and it arrives that morning.'
}

// Holiday dispatch: the homepage line and the shipping policy table. Each
// closure is one entry; update the dates and copy every year alongside
// CHRISTMAS_CUTOFF above, and add an entry for any other closure once the
// fulfilment partner confirms it. Phases run in order, each until the next
// starts; nothing shows before the first phase or from `normalFrom`. The
// table shows from the first phase to `normalFrom`. Instants are UTC, which
// is London time outside British Summer Time (use +01:00 offsets in BST).
// 2026, from Callum (Custom Spirit Co, 17 Dec 2026): last dispatch 3pm
// Wednesday 23 December; closed to Saturday 26th; open and dispatching
// Sunday 27 and Monday 28 December; closed to Monday 4 January. Closed on
// bank holidays; no other closures planned. We offer Tracked 48 only, so his
// Tracked 24 Christmas date does not appear.
export interface HolidayClosure {
  heading: string
  normalFrom: string
  phases: { from: string; line: string }[]
  rows: { when: string; what: string }[]
}

export const HOLIDAY_CLOSURES: HolidayClosure[] = [
  {
    heading: 'Christmas and New Year dispatch',
    normalFrom: '2027-01-04T00:00:00Z',
    phases: [
      { from: '2026-11-16T00:00:00Z', line: 'Order by 3pm Friday 18 December for delivery before Christmas.' },
      { from: '2026-12-18T15:00:00Z', line: 'Too late for Christmas by post. Orders placed by 3pm on Wednesday 23 December go out that day.' },
      { from: '2026-12-23T15:00:00Z', line: 'We are closed until Sunday 27 December. Orders placed now go out that day.' },
      { from: '2026-12-27T00:00:00Z', line: 'Dispatching Sunday 27 and Monday 28 December. Orders after 3pm on Monday 28 December go out Monday 4 January.' },
      { from: '2026-12-28T15:00:00Z', line: 'We are closed until Monday 4 January. Orders placed now go out that day.' },
    ],
    rows: [
      { when: 'Friday 18 December, 3pm', what: 'Last order for delivery before Christmas' },
      { when: 'Wednesday 23 December, 3pm', what: 'Last dispatch before Christmas' },
      { when: 'Thursday 24 to Saturday 26 December', what: 'Closed' },
      { when: 'Sunday 27 and Monday 28 December', what: 'Dispatching, orders by 3pm go out the same day' },
      { when: 'Tuesday 29 December to Sunday 3 January', what: 'Closed' },
      { when: 'Monday 4 January', what: 'Normal service' },
    ],
  },
]

function activeClosure(now: Date): HolidayClosure | null {
  const t = now.getTime()
  return (
    HOLIDAY_CLOSURES.find(
      (c) => c.phases.length > 0 && Date.parse(c.phases[0].from) <= t && t < Date.parse(c.normalFrom),
    ) ?? null
  )
}

/** The homepage line for right now, or null outside every closure window. */
export function holidayDispatchLine(now = new Date()): string | null {
  const closure = activeClosure(now)
  if (!closure) return null
  const t = now.getTime()
  return closure.phases.filter((p) => Date.parse(p.from) <= t).at(-1)?.line ?? null
}

/** The shipping policy table for right now, or null outside every closure window. */
export function holidayDispatchTable(now = new Date()): Pick<HolidayClosure, 'heading' | 'rows'> | null {
  const closure = activeClosure(now)
  return closure ? { heading: closure.heading, rows: closure.rows } : null
}
