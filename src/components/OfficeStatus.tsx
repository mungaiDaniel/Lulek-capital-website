import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import { company } from '../content'
import { isOfficeOpen } from '../lib/timezones'

/** "Open now" / "Closed" computed in Africa/Nairobi time (Mon to Fri, see OFFICE in lib/timezones). */
export function OpenNow({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(() => isOfficeOpen())
  useEffect(() => {
    const id = setInterval(() => setOpen(isOfficeOpen()), 30_000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ${className}`} role="status">
      <span className={`h-2 w-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-cream/40'}`} aria-hidden />
      {open ? 'Open now' : 'Closed'}
    </span>
  )
}

/** Office hours block. TODO-confirm: hours are not in the client brief (open question 7). */
export function OfficeHours() {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-white/15"><Clock size={17} className="text-gold" /></span>
      <div className="pt-1">
        <p className="flex flex-wrap items-center gap-3 font-medium text-cream">Office hours <OpenNow /></p>
        <p className="mt-1 text-cream/80">{company.hours} <span className="text-cream/50">(Nairobi time, EAT)</span></p>
        <p className="mt-1 text-xs text-cream/45">Hours to be confirmed.</p>
      </div>
    </div>
  )
}
