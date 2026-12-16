import { useMemo, useState } from 'react'
import { formatKES, savingsPlan } from '../../lib/calculators'
import { parseNum } from '../../lib/toolsUi'
import { Disclaimer, NumberField, Stat } from './shared'

export default function SavingsPlanner() {
  const [target, setTarget] = useState('')
  const [years, setYears] = useState('')
  const [ret, setRet] = useState('') // no default: we do not suggest a return

  const t = parseNum(target), y = parseNum(years), r = parseNum(ret)
  const errors = {
    target: target !== '' && !(t > 0) ? 'Enter a target above 0.' : undefined,
    years: years !== '' && !(y >= 1 && y <= 60) ? 'Enter between 1 and 60 years.' : undefined,
    ret: ret !== '' && !(r >= 0 && r <= 50) ? 'Enter a return between 0% and 50%.' : undefined,
  }
  const ready = t > 0 && y >= 1 && y <= 60 && r >= 0 && r <= 50
  const result = useMemo(() => (ready ? savingsPlan({ target: t, years: y, annualReturnPercent: r }) : null), [ready, t, y, r])

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <form onSubmit={(e) => e.preventDefault()} className="rounded-[28px] bg-white p-6 ring-1 ring-ink/10 md:p-8" aria-label="Savings goal inputs">
        <div className="grid gap-5">
          <NumberField id="s-target" label="Amount you want to save" prefix="KES" value={target} onChange={setTarget} placeholder="e.g. 1000000" error={errors.target} />
          <NumberField id="s-years" label="Time to reach it" suffix="years" value={years} onChange={setYears} placeholder="e.g. 5" error={errors.years} />
          <NumberField id="s-return" label="Expected annual return" suffix="% p.a." value={ret} onChange={setRet} placeholder="Your own assumption" hint="This is your own assumption, not a forecast. Enter 0 if you assume no growth." error={errors.ret} />
        </div>
      </form>
      <div className="rounded-[28px] bg-green p-6 text-cream md:p-8" aria-live="polite">
        {!result ? (
          <p className="grid min-h-60 place-items-center text-center text-cream/75">Enter an amount, a time and the return you want to assume to see the monthly contribution.</p>
        ) : (
          <>
            <Stat tone="dark" big label="Monthly contribution needed" value={formatKES(result.monthlyContribution)} />
            <p className="mt-1 text-sm text-cream/70">Paid at the end of each month for {result.months} months.</p>
            <div className="mt-7 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
              <Stat tone="dark" label="Total you would put in" value={formatKES(result.totalContributed)} />
              <Stat tone="dark" label="Assumed growth" value={formatKES(result.growth)} />
            </div>
            <p className="mt-6 text-sm text-cream/75">Based only on the return you entered, compounded monthly. Real returns can be higher, lower or negative, and are never guaranteed.</p>
          </>
        )}
        <Disclaimer className="mt-6 !text-cream/75 [&_svg]:!text-gold-2" />
      </div>
    </div>
  )
}
