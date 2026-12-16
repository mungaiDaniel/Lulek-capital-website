import { describe, expect, it } from 'vitest'
import { discussLink, isComplete, QUESTIONS, recommendCovers, type Answers } from './coverQuiz'

const base: Answers = { dependants: 'no', home: 'rent', work: 'yes', business: 'no', travel: 'no', vehicles: 'no' }
const byId = (a: Answers) => Object.fromEntries(recommendCovers(a).map((r) => [r.id, r.priority]))

describe('recommendCovers', () => {
  it('always returns all six cover types', () => {
    expect(recommendCovers(base).map((r) => r.id).sort()).toEqual(['business', 'life', 'medical', 'motor', 'property', 'travel'])
  })
  it('flags life cover for dependants and for a mortgage', () => {
    expect(byId({ ...base, dependants: 'yes' }).life).toBe('high')
    expect(byId({ ...base, home: 'mortgage' }).life).toBe('high')
    expect(byId(base).life).toBe('low')
  })
  it('flags medical by work-cover status', () => {
    expect(byId({ ...base, work: 'no' }).medical).toBe('high')
    expect(byId({ ...base, work: 'partly' }).medical).toBe('consider')
    expect(byId({ ...base, work: 'yes' }).medical).toBe('low')
    expect(byId({ ...base, work: 'yes', dependants: 'yes' }).medical).toBe('consider')
  })
  it('property: owners high, renters consider', () => {
    expect(byId({ ...base, home: 'own' }).property).toBe('high')
    expect(byId({ ...base, home: 'rent' }).property).toBe('consider')
  })
  it('motor, business and travel follow their single answers', () => {
    expect(byId({ ...base, vehicles: 'yes' }).motor).toBe('high')
    expect(byId({ ...base, business: 'yes' }).business).toBe('high')
    expect(byId({ ...base, travel: 'often' }).travel).toBe('high')
    expect(byId({ ...base, travel: 'sometimes' }).travel).toBe('consider')
  })
  it('sorts high before consider before low', () => {
    const r = recommendCovers({ dependants: 'yes', home: 'rent', work: 'partly', business: 'no', travel: 'no', vehicles: 'yes' })
    const ranks = r.map((x) => ({ high: 0, consider: 1, low: 2 })[x.priority])
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b))
  })
  it('never mentions prices or insurers in its copy', () => {
    const text = recommendCovers({ dependants: 'yes', home: 'mortgage', work: 'no', business: 'yes', travel: 'often', vehicles: 'yes' })
      .map((r) => `${r.blurb} ${r.reason}`).join(' ')
    expect(text).not.toMatch(/KES|Ksh|\d{3,}|premium|%|Sanlam|Britam|Jubilee|APA|AIG|Old Mutual|Madison|Heritage|ICEA|Bupa|Aetna|Cigna|Abans/i)
  })
})

describe('isComplete / discussLink', () => {
  it('needs every question answered', () => {
    expect(isComplete({})).toBe(false)
    expect(isComplete(base)).toBe(true)
    expect(QUESTIONS).toHaveLength(6)
  })
  it('links flagged covers (not low ones) to the contact form', () => {
    const link = discussLink(recommendCovers({ ...base, dependants: 'yes', vehicles: 'yes' }))
    expect(link.startsWith('/contact?intent=cover&covers=')).toBe(true)
    expect(link).toContain('life')
    expect(link).toContain('motor')
    expect(link).not.toContain('business')
  })
  it('still works with nothing flagged', () => {
    const none = recommendCovers({ dependants: 'no', home: 'own', work: 'yes', business: 'no', travel: 'no', vehicles: 'no' })
    expect(discussLink(none)).toContain('property') // owning a home is flagged
    expect(discussLink([])).toBe('/contact?intent=cover')
  })
})
