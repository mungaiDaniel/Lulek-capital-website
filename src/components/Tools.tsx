import { lazy, Suspense, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Calculator, PiggyBank, ShieldCheck } from 'lucide-react'
import { SectionHead } from './ui'
import { Disclaimer } from './tools/shared'

const MortgageCalculator = lazy(() => import('./tools/MortgageCalculator'))
const CoverQuiz = lazy(() => import('./tools/CoverQuiz'))
const SavingsPlanner = lazy(() => import('./tools/SavingsPlanner'))

const TOOLS = [
  { id: 'mortgage', label: 'Mortgage affordability', icon: Calculator, blurb: 'Estimate the loan and property budget your income could support.', Panel: MortgageCalculator },
  { id: 'cover', label: 'What cover do I need?', icon: ShieldCheck, blurb: 'Six quick questions give you a checklist of cover worth discussing.', Panel: CoverQuiz },
  { id: 'savings', label: 'Savings goal planner', icon: PiggyBank, blurb: 'Work out the monthly amount needed to reach a savings target.', Panel: SavingsPlanner },
] as const

/** The Tools section (homepage and /tools). Tabs follow the WAI-ARIA pattern: arrow keys move, panels keep their state. */
export function Tools() {
  const [active, setActive] = useState(0)
  const [opened, setOpened] = useState<number[]>([0]) // panels visited so far stay mounted (hidden) to keep their inputs
  const uid = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const show = (i: number) => { setActive(i); setOpened((o) => (o.includes(i) ? o : [...o, i])) }

  const onKey = (e: KeyboardEvent) => {
    const last = TOOLS.length - 1
    const next = e.key === 'ArrowRight' ? (active === last ? 0 : active + 1) : e.key === 'ArrowLeft' ? (active === 0 ? last : active - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1
    if (next < 0) return
    e.preventDefault()
    show(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="tools" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Tools" title={<>Plan with a little <span className="text-green">more clarity.</span></>} sub="Three simple tools to help you think through property, protection and saving. They give rough estimates to start a conversation, not advice." />

        <div role="tablist" aria-label="Planning tools" onKeyDown={onKey} className="mt-12 grid gap-3 md:grid-cols-3">
          {TOOLS.map((t, i) => {
            const on = i === active
            return (
              <button
                key={t.id}
                ref={(el) => { tabs.current[i] = el }}
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={on}
                aria-controls={`${uid}-panel-${t.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => show(i)}
                className={`flex items-start gap-4 rounded-[22px] p-5 text-left ring-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green ${on ? 'bg-ink text-cream ring-ink' : 'bg-white ring-ink/10 hover:ring-green/50'}`}
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${on ? 'bg-gold text-ink' : 'bg-green/10 text-green'}`}><t.icon size={21} /></span>
                <span>
                  <span className="block font-display text-xl leading-tight">{t.label}</span>
                  <span className={`mt-1 block text-sm ${on ? 'text-cream/70' : 'text-stone'}`}>{t.blurb}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6">
          {TOOLS.map((t, i) => (
            <div key={t.id} role="tabpanel" id={`${uid}-panel-${t.id}`} aria-labelledby={`${uid}-tab-${t.id}`} hidden={i !== active} tabIndex={0} className="outline-none focus-visible:ring-2 focus-visible:ring-green">
              {opened.includes(i) ? (
                <Suspense fallback={<div className="min-h-72 animate-pulse rounded-[28px] bg-ink/5" aria-busy="true" />}><t.Panel /></Suspense>
              ) : null}
            </div>
          ))}
        </div>
        <Disclaimer className="mt-6" />
      </div>
    </section>
  )
}
