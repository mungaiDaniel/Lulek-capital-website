import { useMemo, useState } from 'react'
import {
  amortisationByYear, DEFAULT_DTI_CAP, DEFAULT_RATE, formatKES, MAX_TERM_YEARS, MIN_TERM_YEARS, mortgageAffordability,
} from '../../lib/calculators'
import { parseNum } from '../../lib/toolsUi'
import { Disclaimer, NumberField, Stat } from './shared'

/** Stacked bars: what part of each year's repayments is principal (green) and interest (gold). */
function AmortisationChart({ rows }: { rows: ReturnType<typeof amortisationByYear> }) {
  const W = 640, H = 240, padL = 8, padR = 8, padT = 12, padB = 30
  const max = Math.max(...rows.map((r) => r.principal + r.interest), 1)
  const bw = (W - padL - padR) / rows.length
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / max)
  const first = rows[0]
  const last = rows[rows.length - 1]
  const summary = `Bar chart of repayments per year over ${rows.length} years. In year 1, about ${Math.round((first.interest / (first.interest + first.principal)) * 100)}% of repayments is interest. By year ${last.year} it is about ${Math.round((last.interest / Math.max(1, last.interest + last.principal)) * 100)}%.`
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={summary} className="h-auto w-full">
        <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB} stroke="#0E3524" strokeOpacity="0.25" />
        {rows.map((r, i) => {
          const x = padL + i * bw + bw * 0.12
          const w = bw * 0.76
          const yPrin = y(r.principal)
          const yTop = y(r.principal + r.interest)
          return (
            <g key={r.year}>
              <rect x={x} y={yPrin} width={w} height={H - padB - yPrin} fill="#195C3D" rx="1.5" />
              <rect x={x} y={yTop} width={w} height={Math.max(0, yPrin - yTop)} fill="#8A5F22" rx="1.5" />
              {(r.year === 1 || r.year % 5 === 0) && <text x={x + w / 2} y={H - 10} textAnchor="middle" fontSize="11" fill="#6b736f">{r.year}</text>}
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone">
        <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-green" aria-hidden /> Principal (the loan itself)</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-gold-deep" aria-hidden /> Interest</span>
        <span>Year of the loan →</span>
      </figcaption>
    </figure>
  )
}

export default function MortgageCalculator() {
  const [income, setIncome] = useState('')
  const [existing, setExisting] = useState('')
  const [deposit, setDeposit] = useState('')
  const [rate, setRate] = useState(String(DEFAULT_RATE))
  const [term, setTerm] = useState(20)
  const [cap, setCap] = useState(String(DEFAULT_DTI_CAP * 100))

  const inc = parseNum(income)
  const ex = parseNum(existing)
  const dep = parseNum(deposit)
  const r = parseNum(rate)
  const c = parseNum(cap)

  const errors = {
    income: income !== '' && !(inc > 0) ? 'Enter a monthly income above 0.' : undefined,
    existing: existing !== '' && !(ex >= 0) ? 'Enter 0 or more.' : undefined,
    deposit: deposit !== '' && !(dep >= 0) ? 'Enter 0 or more.' : undefined,
    rate: !(r >= 0 && r <= 40) ? 'Enter a rate between 0% and 40%.' : undefined,
    cap: !(c >= 10 && c <= 60) ? 'Enter a cap between 10% and 60%.' : undefined,
  }
  const valid = inc > 0 && !errors.existing && !errors.deposit && !errors.rate && !errors.cap

  const result = useMemo(
    () => (valid ? mortgageAffordability({ monthlyNetIncome: inc, existingRepayments: ex || 0, deposit: dep || 0, annualRatePercent: r, termYears: term, dtiCap: c / 100 }) : null),
    [valid, inc, ex, dep, r, term, c],
  )
  const rows = useMemo(() => (result && result.loanAmount > 0 ? amortisationByYear(result.loanAmount, r, term) : []), [result, r, term])

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <form onSubmit={(e) => e.preventDefault()} className="rounded-[28px] bg-white p-6 ring-1 ring-ink/10 md:p-8" aria-label="Mortgage affordability inputs">
        <div className="grid gap-5">
          <NumberField id="m-income" label="Monthly net income (after tax)" prefix="KES" value={income} onChange={setIncome} placeholder="e.g. 250000" error={errors.income} />
          <NumberField id="m-existing" label="Existing loan repayments each month" prefix="KES" value={existing} onChange={setExisting} placeholder="0" hint="Car loans, SACCO loans, credit cards and so on." error={errors.existing} />
          <NumberField id="m-deposit" label="Deposit you have saved" prefix="KES" value={deposit} onChange={setDeposit} placeholder="0" error={errors.deposit} />
          <NumberField id="m-rate" label="Interest rate" suffix="% p.a." value={rate} onChange={setRate} hint={<>Rates vary by lender and change over time. {DEFAULT_RATE}% is only a starting point. Use the rate you have been quoted.</>} error={errors.rate} />
          <div>
            <label htmlFor="m-term" className="mb-2 flex items-center justify-between text-sm font-medium">Loan term <output htmlFor="m-term" className="font-display text-xl text-green">{term} years</output></label>
            <input id="m-term" type="range" min={MIN_TERM_YEARS} max={MAX_TERM_YEARS} step={1} value={term} onChange={(e) => setTerm(Number(e.target.value))} className="w-full accent-[#195C3D]" aria-valuetext={`${term} years`} />
            <div className="mt-1 flex justify-between text-xs text-stone"><span>{MIN_TERM_YEARS}</span><span>{MAX_TERM_YEARS}</span></div>
          </div>
          <details className="rounded-2xl bg-paper p-4 ring-1 ring-ink/10">
            <summary className="cursor-pointer text-sm font-medium">Advanced: debt-to-income cap</summary>
            <div className="mt-4">
              <NumberField id="m-cap" label="Share of income that can go to loan repayments" suffix="%" value={cap} onChange={setCap} hint="Lenders set their own limits. 40% is a common rule of thumb, not a guarantee of approval." error={errors.cap} />
            </div>
          </details>
        </div>
      </form>

      <div className="rounded-[28px] bg-green p-6 text-cream md:p-8" aria-live="polite">
        {!result ? (
          <p className="grid min-h-60 place-items-center text-center text-cream/75">Enter your monthly net income to see an estimate.</p>
        ) : (
          <>
            <Stat tone="dark" big label="Estimated property budget" value={formatKES(result.propertyBudget)} />
            <p className="mt-1 text-sm text-cream/70">Estimated loan plus your deposit.</p>
            <div className="mt-7 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
              <Stat tone="dark" label="Max monthly repayment" value={formatKES(result.maxMonthlyRepayment)} />
              <Stat tone="dark" label="Estimated loan amount" value={formatKES(result.loanAmount)} />
            </div>
            {result.loanAmount === 0 ? (
              <p className="mt-6 rounded-2xl bg-white/10 p-4 text-sm">Your existing repayments already use up the repayment cap, so no new loan is shown. An advisor can talk through your options.</p>
            ) : (
              <>
                <p className="mt-6 text-sm text-cream/75">Over {term} years that is about {formatKES(result.totalRepaid)} repaid, of which about {formatKES(result.totalInterest)} is interest.</p>
                <div className="mt-6 rounded-2xl bg-white p-4 text-ink">
                  <p className="mb-2 text-sm font-medium">Where each year’s repayments go</p>
                  <AmortisationChart rows={rows} />
                </div>
              </>
            )}
          </>
        )}
        <Disclaimer className="mt-6 !text-cream/75 [&_svg]:!text-gold-2" />
      </div>
    </div>
  )
}
