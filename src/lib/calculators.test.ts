import { describe, expect, it } from 'vitest'
import {
  amortisationByYear, clampTerm, DEFAULT_DTI_CAP, formatKES, loanFromPayment, monthlyPayment, mortgageAffordability, savingsPlan,
} from './calculators'

describe('monthlyPayment (annuity)', () => {
  it('matches a known value: KES 1,000,000 at 13% over 20 years', () => {
    // r = 0.13/12, n = 240  ->  P ≈ 11,715.76
    expect(monthlyPayment(1_000_000, 13, 240)).toBeCloseTo(11_715.76, 1)
  })
  it('at 0% interest is simply loan / months', () => {
    expect(monthlyPayment(1_200_000, 0, 120)).toBe(10_000)
  })
  it('handles a very short term (1 month = repay everything plus one month of interest)', () => {
    expect(monthlyPayment(100_000, 12, 1)).toBeCloseTo(101_000, 6)
  })
  it('handles a 12-month term', () => {
    const p = monthlyPayment(120_000, 12, 12)
    expect(p).toBeCloseTo(10_661.85, 1)
    expect(p * 12).toBeGreaterThan(120_000)
  })
  it('returns 0 for no loan, no term, or garbage input', () => {
    expect(monthlyPayment(0, 13, 120)).toBe(0)
    expect(monthlyPayment(100_000, 13, 0)).toBe(0)
    expect(monthlyPayment(NaN, 13, 120)).toBe(0)
    expect(monthlyPayment(-5, 13, 120)).toBe(0)
  })
})

describe('loanFromPayment (inverse)', () => {
  it('round-trips with monthlyPayment', () => {
    const pay = monthlyPayment(5_000_000, 13, 300)
    expect(loanFromPayment(pay, 13, 300)).toBeCloseTo(5_000_000, 4)
  })
  it('at 0% is payment × months', () => {
    expect(loanFromPayment(20_000, 0, 60)).toBe(1_200_000)
  })
  it('returns 0 when there is nothing to repay with', () => {
    expect(loanFromPayment(0, 13, 240)).toBe(0)
    expect(loanFromPayment(10_000, 13, 0)).toBe(0)
  })
})

describe('mortgageAffordability', () => {
  const base = { monthlyNetIncome: 200_000, existingRepayments: 20_000, deposit: 1_000_000, annualRatePercent: 13, termYears: 20 }

  it('applies the default 40% debt-to-income cap, net of existing repayments', () => {
    const r = mortgageAffordability(base)
    expect(DEFAULT_DTI_CAP).toBe(0.4)
    expect(r.totalRepaymentCapacity).toBe(80_000)
    expect(r.maxMonthlyRepayment).toBe(60_000)
    expect(r.months).toBe(240)
  })
  it('loan amount is consistent with the annuity formula and budget = loan + deposit', () => {
    const r = mortgageAffordability(base)
    expect(monthlyPayment(r.loanAmount, 13, 240)).toBeCloseTo(60_000, 4)
    expect(r.propertyBudget).toBeCloseTo(r.loanAmount + 1_000_000, 6)
    expect(r.totalRepaid).toBeCloseTo(60_000 * 240, 4)
    expect(r.totalInterest).toBeCloseTo(r.totalRepaid - r.loanAmount, 4)
  })
  it('respects a custom cap', () => {
    expect(mortgageAffordability({ ...base, dtiCap: 0.3 }).maxMonthlyRepayment).toBe(40_000)
  })
  it('gives no loan when existing repayments already use up the cap', () => {
    const r = mortgageAffordability({ ...base, existingRepayments: 90_000 })
    expect(r.maxMonthlyRepayment).toBe(0)
    expect(r.loanAmount).toBe(0)
    expect(r.propertyBudget).toBe(1_000_000) // only the deposit
    expect(r.totalInterest).toBe(0)
  })
  it('0% interest: loan = repayment × months', () => {
    const r = mortgageAffordability({ ...base, annualRatePercent: 0 })
    expect(r.loanAmount).toBe(60_000 * 240)
    expect(r.totalInterest).toBe(0)
  })
  it('very short term (clamped to the 5-year minimum) and long term (clamped to 25)', () => {
    expect(mortgageAffordability({ ...base, termYears: 1 }).months).toBe(60)
    expect(mortgageAffordability({ ...base, termYears: 0 }).months).toBe(60)
    expect(mortgageAffordability({ ...base, termYears: 40 }).months).toBe(300)
  })
  it('a longer term supports a larger loan at the same repayment', () => {
    const short = mortgageAffordability({ ...base, termYears: 5 }).loanAmount
    const long = mortgageAffordability({ ...base, termYears: 25 }).loanAmount
    expect(long).toBeGreaterThan(short)
  })
  it('a higher rate supports a smaller loan', () => {
    const low = mortgageAffordability({ ...base, annualRatePercent: 10 }).loanAmount
    const high = mortgageAffordability({ ...base, annualRatePercent: 16 }).loanAmount
    expect(low).toBeGreaterThan(high)
  })
  it('never returns negatives or NaN for bad input', () => {
    const r = mortgageAffordability({ monthlyNetIncome: -1, existingRepayments: NaN, deposit: -50, annualRatePercent: -3, termYears: NaN })
    for (const v of Object.values(r)) { expect(Number.isFinite(v)).toBe(true); expect(v).toBeGreaterThanOrEqual(0) }
  })
})

describe('clampTerm', () => {
  it('keeps whole years inside 5..25', () => {
    expect(clampTerm(4)).toBe(5)
    expect(clampTerm(10.4)).toBe(10)
    expect(clampTerm(30)).toBe(25)
    expect(clampTerm(NaN)).toBe(5)
  })
})

describe('amortisationByYear', () => {
  it('pays the loan off exactly, with principal summing to the loan', () => {
    const rows = amortisationByYear(5_000_000, 13, 20)
    expect(rows).toHaveLength(20)
    expect(rows.reduce((s, r) => s + r.principal, 0)).toBeCloseTo(5_000_000, 3)
    expect(rows.at(-1)!.balance).toBe(0)
  })
  it('interest falls and principal rises year on year', () => {
    const rows = amortisationByYear(5_000_000, 13, 20)
    expect(rows[0].interest).toBeGreaterThan(rows[19].interest)
    expect(rows[0].principal).toBeLessThan(rows[19].principal)
  })
  it('total interest equals payments minus loan', () => {
    const rows = amortisationByYear(1_000_000, 13, 10)
    const interest = rows.reduce((s, r) => s + r.interest, 0)
    expect(interest).toBeCloseTo(monthlyPayment(1_000_000, 13, 120) * 120 - 1_000_000, 3)
  })
  it('0% rate has no interest', () => {
    const rows = amortisationByYear(120_000, 0, 5)
    expect(rows.every((r) => r.interest === 0)).toBe(true)
  })
  it('is empty with no loan or no term', () => {
    expect(amortisationByYear(0, 13, 10)).toEqual([])
    expect(amortisationByYear(1_000_000, 13, 0)).toEqual([])
  })
})

describe('savingsPlan', () => {
  it('0% return: target / months', () => {
    const r = savingsPlan({ target: 1_200_000, years: 10, annualReturnPercent: 0 })
    expect(r.monthlyContribution).toBe(10_000)
    expect(r.growth).toBe(0)
  })
  it('matches the future-value-of-annuity formula', () => {
    // 1,000,000 in 5 years at 10%: PMT ≈ 12,913.7
    const r = savingsPlan({ target: 1_000_000, years: 5, annualReturnPercent: 10 })
    expect(r.monthlyContribution).toBeCloseTo(12_913.7, 0)
    const m = 0.1 / 12
    const fv = r.monthlyContribution * ((Math.pow(1 + m, 60) - 1) / m)
    expect(fv).toBeCloseTo(1_000_000, 3)
    expect(r.growth).toBeCloseTo(1_000_000 - r.totalContributed, 6)
  })
  it('a higher return needs a smaller contribution', () => {
    const a = savingsPlan({ target: 1_000_000, years: 5, annualReturnPercent: 5 }).monthlyContribution
    const b = savingsPlan({ target: 1_000_000, years: 5, annualReturnPercent: 12 }).monthlyContribution
    expect(b).toBeLessThan(a)
  })
  it('returns zeros for no target or no time', () => {
    expect(savingsPlan({ target: 0, years: 5, annualReturnPercent: 5 }).monthlyContribution).toBe(0)
    expect(savingsPlan({ target: 100_000, years: 0, annualReturnPercent: 5 }).monthlyContribution).toBe(0)
  })
})

describe('formatKES', () => {
  it('uses whole shillings with grouping and no decimals', () => {
    const s = formatKES(1_234_567.8)
    expect(s).toMatch(/1,234,568/)
    expect(s).not.toMatch(/\./)
    expect(s).toMatch(/KSh|Ksh|KES/i)
  })
  it('is safe on NaN', () => {
    expect(formatKES(NaN)).toMatch(/0/)
  })
})
