import { BadgeCheck, Building2, ShieldCheck } from 'lucide-react'
import { Reveal } from './ui'

// Text badges only. TODO: once the client supplies the IRA licence number and ICIFA membership number, and written
// permission to use the official logos (brief open question 2), add the numbers here and consider the logos.
const ITEMS = [
  { icon: Building2, title: 'Incorporated in Kenya', detail: '2023' },
  { icon: ShieldCheck, title: 'Insurance Regulatory Authority', detail: 'Kenya' },
  { icon: BadgeCheck, title: 'ICIFA', detail: '' }, // brief gives no further description, so none is shown
] as const

/** "Regulated & registered" strip shown just above the contact section on the homepage. */
export function TrustStrip() {
  return (
    <section aria-labelledby="trust-title" className="border-y border-ink/10 bg-paper py-12">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 id="trust-title" className="text-center font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Regulated &amp; registered</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {ITEMS.map((i) => (
              <li key={i.title} className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-ink/10">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green/10 text-green"><i.icon size={21} aria-hidden /></span>
                <span><span className="block font-medium leading-tight">{i.title}</span>{i.detail && <span className="block text-sm text-stone">{i.detail}</span>}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
