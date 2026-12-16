// Time-zone helpers built only on Intl.DateTimeFormat (no libraries).

/** Office hours, always interpreted in Nairobi time. TODO-confirm with the client (brief open question 7). */
export const OFFICE = { tz: 'Africa/Nairobi', openHour: 8, closeHour: 17, days: [1, 2, 3, 4, 5] as number[] }

export const cities = [
  { name: 'London', tz: 'Europe/London' },
  { name: 'Stockholm', tz: 'Europe/Stockholm' },
  { name: 'Dubai', tz: 'Asia/Dubai' },
  { name: 'New York', tz: 'America/New_York' },
  { name: 'Toronto', tz: 'America/Toronto' },
  { name: 'Johannesburg', tz: 'Africa/Johannesburg' },
] as const

export type City = (typeof cities)[number]

type Wall = { year: number; month: number; day: number; hour: number; minute: number; second: number; weekday: number }

const WEEKDAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** The wall-clock date and time of an instant in a given zone. */
function wall(date: Date, tz: string): Wall {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', weekday: 'short',
    year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  })
  const o: Record<string, string> = {}
  for (const p of fmt.formatToParts(date)) o[p.type] = p.value
  return { year: +o.year, month: +o.month, day: +o.day, hour: +o.hour % 24, minute: +o.minute, second: +o.second, weekday: WEEKDAYS[o.weekday] }
}

/** Zone offset from UTC at an instant, in ms. */
function offsetMs(date: Date, tz: string): number {
  const w = wall(date, tz)
  return Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute, w.second) - Math.floor(date.getTime() / 1000) * 1000
}

/** The instant at which the wall clock in `tz` reads the given date and time. */
export function wallToInstant(year: number, month: number, day: number, hour: number, minute: number, tz: string): Date {
  const guess = Date.UTC(year, month - 1, day, hour, minute)
  let t = guess - offsetMs(new Date(guess), tz)
  const second = guess - offsetMs(new Date(t), tz) // re-check once so DST changes land correctly
  if (second !== t) t = second
  return new Date(t)
}

const dayNumber = (w: Wall) => Math.floor(Date.UTC(w.year, w.month - 1, w.day) / 86_400_000)

export type LocalHours = {
  open: string
  close: string
  /** -1 / 0 / +1: the local calendar day relative to the Nairobi day. */
  openDayShift: number
  closeDayShift: number
  /** e.g. "UTC+1" */
  offset: string
  /** Local open and close as minutes since local midnight, for drawing a bar. */
  openMin: number
  closeMin: number
}

/** Lulek's office hours today (Nairobi date), expressed in `tz`. DST is handled for that date. */
export function officeHoursIn(tz: string, now: Date = new Date()): LocalHours {
  const nbo = wall(now, OFFICE.tz)
  const open = wallToInstant(nbo.year, nbo.month, nbo.day, OFFICE.openHour, 0, OFFICE.tz)
  const close = wallToInstant(nbo.year, nbo.month, nbo.day, OFFICE.closeHour, 0, OFFICE.tz)
  const hm = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  const off = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' })
    .formatToParts(open).find((p) => p.type === 'timeZoneName')?.value.replace('GMT', 'UTC') ?? ''
  const wo = wall(open, tz)
  const wc = wall(close, tz)
  return {
    open: hm.format(open), close: hm.format(close),
    openDayShift: dayNumber(wo) - dayNumber(nbo), closeDayShift: dayNumber(wc) - dayNumber(nbo),
    offset: off === 'UTC' ? 'UTC+0' : off,
    openMin: wo.hour * 60 + wo.minute, closeMin: wc.hour * 60 + wc.minute,
  }
}

/** Is the Nairobi office open at this instant? */
export function isOfficeOpen(now: Date = new Date()): boolean {
  const w = wall(now, OFFICE.tz)
  const minutes = w.hour * 60 + w.minute
  return OFFICE.days.includes(w.weekday) && minutes >= OFFICE.openHour * 60 && minutes < OFFICE.closeHour * 60
}

/** Current local time in a zone as "14:05". */
export function timeIn(tz: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now)
}

/** Best guess at the visitor's city from their browser time zone; falls back to London. */
export function guessCity(): City {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    return cities.find((c) => c.tz === tz) ?? cities[0]
  } catch {
    return cities[0]
  }
}
