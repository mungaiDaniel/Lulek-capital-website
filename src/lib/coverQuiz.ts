// "What cover do I need?" quiz. Pure logic, tested in coverQuiz.test.ts.
// Deliberately generic: no prices, no insurers, no product recommendations. It only prompts a conversation.
// DRAFT copy: client to approve.

export type CoverId = 'life' | 'medical' | 'property' | 'motor' | 'business' | 'travel'
export type Priority = 'high' | 'consider' | 'low'

export const COVERS: Record<CoverId, { label: string; blurb: string }> = {
  life: { label: 'Life cover', blurb: 'Financial protection for the people who rely on you.' },
  medical: { label: 'Medical cover', blurb: 'Help with the cost of treatment for you and your family.' },
  property: { label: 'Property cover', blurb: 'Protection for your home, or your belongings if you rent.' },
  motor: { label: 'Motor cover', blurb: 'Protection for your vehicle and for others after an accident.' },
  business: { label: 'Business cover', blurb: 'Protection for your premises, stock, people and income.' },
  travel: { label: 'Travel cover', blurb: 'Support if plans or health go wrong away from home.' },
}

export type Option = { id: string; label: string }
export type Question = { id: 'dependants' | 'home' | 'work' | 'business' | 'travel' | 'vehicles'; text: string; hint?: string; options: Option[] }

export const QUESTIONS: Question[] = [
  { id: 'dependants', text: 'Does anyone depend on your income?', hint: 'For example a spouse, children or parents.', options: [{ id: 'yes', label: 'Yes' }, { id: 'no', label: 'No' }] },
  { id: 'home', text: 'What is your home situation?', options: [{ id: 'mortgage', label: 'I own a home with a mortgage' }, { id: 'own', label: 'I own a home, no mortgage' }, { id: 'rent', label: 'I rent' }] },
  { id: 'work', text: 'Do you have health cover through your work?', options: [{ id: 'yes', label: 'Yes, for me and my family' }, { id: 'partly', label: 'Partly (for me only, or limited)' }, { id: 'no', label: 'No' }] },
  { id: 'business', text: 'Do you own or run a business?', options: [{ id: 'yes', label: 'Yes' }, { id: 'no', label: 'No' }] },
  { id: 'travel', text: 'Do you travel abroad, or live or work outside Kenya?', options: [{ id: 'often', label: 'Often, or I live abroad' }, { id: 'sometimes', label: 'Sometimes' }, { id: 'no', label: 'Rarely or never' }] },
  { id: 'vehicles', text: 'Do you own or drive a vehicle?', options: [{ id: 'yes', label: 'Yes' }, { id: 'no', label: 'No' }] },
]

export type Answers = Partial<Record<Question['id'], string>>
export type CoverResult = { id: CoverId; label: string; blurb: string; priority: Priority; reason: string }

const rank: Record<Priority, number> = { high: 0, consider: 1, low: 2 }
const ORDER: CoverId[] = ['life', 'medical', 'property', 'motor', 'business', 'travel']

export function recommendCovers(a: Answers): CoverResult[] {
  const out: Record<CoverId, [Priority, string]> = {
    life: ['low', 'No dependants or mortgage flagged, but worth revisiting as life changes.'],
    medical: ['low', 'You may be well covered already. It is worth checking what your work cover includes.'],
    property: ['low', 'Not flagged from your answers.'],
    motor: ['low', 'Not flagged: you did not mention a vehicle.'],
    business: ['low', 'Not flagged: you did not mention a business.'],
    travel: ['low', 'Not flagged: you rarely travel abroad.'],
  }

  // Life
  if (a.dependants === 'yes' && a.home === 'mortgage') out.life = ['high', 'People rely on your income and you have a mortgage to repay.']
  else if (a.dependants === 'yes') out.life = ['high', 'People rely on your income.']
  else if (a.home === 'mortgage') out.life = ['high', 'You have a mortgage that would still need repaying.']
  else if (a.business === 'yes') out.life = ['consider', 'A business often depends on its owner. Worth discussing.']

  // Medical
  if (a.work === 'no') out.medical = ['high', 'You have no health cover through work.']
  else if (a.work === 'partly') out.medical = ['consider', 'Your work cover is limited, so there may be gaps for you or your family.']
  else if (a.work === 'yes' && a.dependants === 'yes') out.medical = ['consider', 'Check that your work cover really includes the people who depend on you.']

  // Property
  if (a.home === 'mortgage' || a.home === 'own') out.property = ['high', 'Your home is likely your biggest asset.']
  else if (a.home === 'rent') out.property = ['consider', 'Renting? Your belongings may still need protection.']

  // Motor
  if (a.vehicles === 'yes') out.motor = ['high', 'You own or drive a vehicle.']

  // Business
  if (a.business === 'yes') out.business = ['high', 'You run a business with premises, people or income to protect.']

  // Travel
  if (a.travel === 'often') out.travel = ['high', 'You travel often, or live or work abroad.']
  else if (a.travel === 'sometimes') out.travel = ['consider', 'You travel from time to time.']

  return ORDER.map((id) => ({ id, ...COVERS[id], priority: out[id][0], reason: out[id][1] }))
    .sort((x, y) => rank[x.priority] - rank[y.priority] || ORDER.indexOf(x.id) - ORDER.indexOf(y.id))
}

export const isComplete = (a: Answers) => QUESTIONS.every((q) => !!a[q.id])

/** Contact-form link that carries the flagged covers (high + consider) so the form can pre-fill the message. */
export function discussLink(results: CoverResult[]): string {
  const ids = results.filter((r) => r.priority !== 'low').map((r) => r.id)
  return `/contact?intent=cover${ids.length ? `&covers=${ids.join(',')}` : ''}`
}

export const isCoverId = (s: string): s is CoverId => s in COVERS
