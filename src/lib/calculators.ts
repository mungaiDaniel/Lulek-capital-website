// ─────────────────────────────────────────────────────────────
// Illustrative calculators. Every function is pure and tested (calculators.test.ts).
// Nothing here is advice, a quote or an offer: the UI always says so.
// ─────────────────────────────────────────────────────────────

export const DEFAULT_RATE = 13 // % p.a. Illustrative only: rates vary by lender.
export const DEFAULT_DTI_CAP = 0.4 // share of net income that may go to total debt repayments
export const MIN_TERM_YEARS = 5
export const MAX_TERM_YEARS = 25

const num = (n: number) => (Number.isFinite(n) ? n : 0)
const nonNeg = (n: number) => Math.max(0, num(n))

/** "Ksh 1,234,568": whole shillings, per the site standard. */
export const formatKES = (n: number) =>
  new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 }).format(Math.round(num(n)))

/** Monthly rate from a nominal annual percentage (13 -> 0.13/12). */
export const monthlyRate = (annualPercent: number) => nonNeg(annualPercent) / 100 / 12

/**
 * Standard annuity (level monthly repayment): P = L·r / (1 − (1+r)^−n), or L/n when r = 0.
 * `months` is the number of monthly payments.
 */
export function monthlyPayment(loan: number, annualPercent: number, months: number): number {
  const L = nonNeg(loan)
  const n = Math.floor(nonNeg(months))
  if (L === 0 || n === 0) return 0
  const r = monthlyRate(annualPercent)
  if (r === 0) return L / n
  return (L * r) / (1 - Math.pow(1 + r, -n))
}

/** Inverse of monthlyPayment: the loan a given monthly repayment can service. L = P·(1 − (1+r)^−n)/r, or P·n when r = 0. */
export function loanFromPayment(payment: number, annualPercent: number, months: number): number {
  const P = nonNeg(payment)
  const n = Math.floor(nonNeg(months))
  if (P === 0 || n === 0) return 0
  const r = monthlyRate(annualPercent)
  if (r === 0) return P * n
  return (P * (1 - Math.pow(1 + r, -n))) / r
}

export type MortgageInput = {
  monthlyNetIncome: number
  existingRepayments: number
  deposit: number
  annualRatePercent: number
  termYears: number
  /** 0 to 1; defaults to 40%. */
  dtiCap?: number
}

export type MortgageResult = {
  /** Income × cap, before existing repayments. */
  totalRepaymentCapacity: number
  /** Estimated maximum monthly repayment on a new loan (never negative). */
  maxMonthlyRepayment: number
  loanAmount: number
  /** Loan + deposit. */
  propertyBudget: number
  totalInterest: number
  totalRepaid: number
  months: number
}

/** Clamp the term to the supported 5 to 25 years (whole years). */
export const clampTerm = (years: number) => Math.min(MAX_TERM_YEARS, Math.max(MIN_TERM_YEARS, Math.round(num(years)) || MIN_TERM_YEARS))

export function mortgageAffordability(i: MortgageInput): MortgageResult {
  const cap = Math.min(1, Math.max(0, i.dtiCap ?? DEFAULT_DTI_CAP))
  const months = clampTerm(i.termYears) * 12
  const capacity = nonNeg(i.monthlyNetIncome) * cap
  const maxMonthlyRepayment = Math.max(0, capacity - nonNeg(i.existingRepayments))
  const loanAmount = loanFromPayment(maxMonthlyRepayment, i.annualRatePercent, months)
  const totalRepaid = maxMonthlyRepayment * months
  return {
    totalRepaymentCapacity: capacity,
    maxMonthlyRepayment,
    loanAmount,
    propertyBudget: loanAmount + nonNeg(i.deposit),
    totalInterest: loanAmount > 0 ? Math.max(0, totalRepaid - loanAmount) : 0,
    totalRepaid: loanAmount > 0 ? totalRepaid : 0,
    months,
  }
}

export type YearRow = { year: number; principal: number; interest: number; balance: number }

/** Principal and interest paid in each year of a level-payment loan, plus the balance at year end. */
export function amortisationByYear(loan: number, annualPercent: number, years: number): YearRow[] {
  const L = nonNeg(loan)
  const n = Math.floor(nonNeg(years)) * 12
  if (L === 0 || n === 0) return []
  const r = monthlyRate(annualPercent)
  const pay = monthlyPayment(L, annualPercent, n)
  const rows: YearRow[] = []
  let balance = L
  for (let y = 1; y <= n / 12; y++) {
    let principal = 0
    let interest = 0
    for (let m = 0; m < 12; m++) {
      const int = balance * r
      const prin = Math.min(balance, pay - int)
      interest += int
      principal += prin
      balance -= prin
    }
    rows.push({ year: y, principal, interest, balance: Math.max(0, balance < 1e-6 ? 0 : balance) })
  }
  return rows
}

export type SavingsInput = { target: number; years: number; annualReturnPercent: number }
export type SavingsResult = { monthlyContribution: number; totalContributed: number; growth: number; months: number }

/**
 * Monthly contribution needed to reach `target`, paying at the end of each month with the return compounded monthly:
 * FV = PMT·((1+r)^n − 1)/r  →  PMT = target·r / ((1+r)^n − 1), or target/n when r = 0.
 */
export function savingsPlan(i: SavingsInput): SavingsResult {
  const target = nonNeg(i.target)
  const months = Math.floor(nonNeg(i.years) * 12)
  if (target === 0 || months === 0) return { monthlyContribution: 0, totalContributed: 0, growth: 0, months }
  const r = monthlyRate(i.annualReturnPercent)
  const monthlyContribution = r === 0 ? target / months : (target * r) / (Math.pow(1 + r, months) - 1)
  const totalContributed = monthlyContribution * months
  return { monthlyContribution, totalContributed, growth: Math.max(0, target - totalContributed), months }
}
