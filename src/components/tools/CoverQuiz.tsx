import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { discussLink, isComplete, QUESTIONS, recommendCovers, type Answers, type Priority } from '../../lib/coverQuiz'
import { Disclaimer } from './shared'

const BADGE: Record<Priority, string> = {
  high: 'bg-green text-cream',
  consider: 'bg-gold-2/60 text-ink',
  low: 'bg-ink/5 text-stone',
}
const BADGE_TEXT: Record<Priority, string> = { high: 'High priority', consider: 'Worth discussing', low: 'Lower priority' }

export default function CoverQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [done, setDone] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => { headingRef.current?.focus({ preventScroll: true }) }, [step, done])

  const q = QUESTIONS[step]
  const results = done ? recommendCovers(answers) : []
  const flagged = results.filter((r) => r.priority !== 'low')
  const rest = results.filter((r) => r.priority === 'low')

  const restart = () => { setAnswers({}); setStep(0); setDone(false) }

  return (
    <div className="rounded-[28px] bg-white p-6 ring-1 ring-ink/10 md:p-10">
      {!done ? (
        <div>
          <div className="flex items-center justify-between text-sm text-stone">
            <p>Question {step + 1} of {QUESTIONS.length}</p>
            <p className="sr-only">{Math.round((step / QUESTIONS.length) * 100)}% complete</p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10" aria-hidden><div className="h-full rounded-full bg-green transition-all duration-500 motion-reduce:transition-none" style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} /></div>

          <fieldset className="mt-8" key={q.id}>
            <legend className="font-display text-3xl leading-tight outline-none md:text-4xl" tabIndex={-1} ref={headingRef as unknown as React.Ref<HTMLLegendElement>}>{q.text}</legend>
            {q.hint && <p className="mt-2 text-stone">{q.hint}</p>}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {q.options.map((o) => {
                const checked = answers[q.id] === o.id
                return (
                  <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl px-5 py-4 ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-green ${checked ? 'bg-green text-cream ring-green' : 'bg-paper ring-ink/15 hover:ring-green/60'}`}>
                    <input type="radio" name={q.id} value={o.id} checked={checked} onChange={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))} className="sr-only" />
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1 ${checked ? 'bg-gold text-ink ring-gold' : 'ring-ink/30'}`} aria-hidden>{checked && <Check size={13} strokeWidth={3} />}</span>
                    {o.label}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-8 flex items-center justify-between">
            <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium ring-1 ring-ink/20 transition hover:bg-ink/5 disabled:invisible"><ArrowLeft size={16} /> Back</button>
            {step < QUESTIONS.length - 1 ? (
              <button type="button" onClick={() => setStep((s) => s + 1)} disabled={!answers[q.id]} className="inline-flex items-center gap-2 rounded-full bg-green px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40">Next <ArrowRight size={16} /></button>
            ) : (
              <button type="button" onClick={() => setDone(true)} disabled={!isComplete(answers)} className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition hover:bg-gold-2 disabled:cursor-not-allowed disabled:opacity-40">See my checklist <ArrowRight size={16} /></button>
            )}
          </div>
        </div>
      ) : (
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="font-display text-3xl outline-none md:text-4xl">Your cover checklist</h3>
          <p className="mt-2 max-w-2xl text-stone">Based on your answers, here is what is worth talking through, most important first. It is a starting point for a conversation, not a recommendation.</p>
          <ol className="mt-8 space-y-3">
            {flagged.map((r, i) => (
              <li key={r.id} className="flex items-start gap-4 rounded-2xl bg-paper p-5 ring-1 ring-ink/10">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-mono text-sm text-cream">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2"><span className="font-display text-xl">{r.label}</span><span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE[r.priority]}`}>{BADGE_TEXT[r.priority]}</span></p>
                  <p className="mt-1 text-stone">{r.blurb}</p>
                  <p className="mt-1 text-sm text-ink/80">Why: {r.reason}</p>
                </div>
              </li>
            ))}
          </ol>
          {rest.length > 0 && (
            <details className="mt-4 rounded-2xl ring-1 ring-ink/10">
              <summary className="cursor-pointer px-5 py-4 text-sm font-medium">Lower priority for now ({rest.length})</summary>
              <ul className="space-y-2 px-5 pb-5 text-sm">
                {rest.map((r) => <li key={r.id}><strong className="font-medium">{r.label}:</strong> <span className="text-stone">{r.reason}</span></li>)}
              </ul>
            </details>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={discussLink(results)} className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-gold-2">Discuss with an advisor <ArrowRight size={16} /></Link>
            <button type="button" onClick={restart} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium ring-1 ring-ink/20 transition hover:bg-ink/5"><RotateCcw size={15} /> Start again</button>
          </div>
        </div>
      )}
      <Disclaimer className="mt-8 border-t border-ink/10 pt-5" />
    </div>
  )
}
