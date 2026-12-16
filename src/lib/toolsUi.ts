export const DISCLAIMER = 'For illustration only — speak to an advisor for personalised advice.'

/** Parses "1,200,000" or "13.5". Empty or invalid input gives NaN so callers can tell "not entered" apart from 0. */
export const parseNum = (s: string) => (s.trim() === '' ? NaN : Number(s.replace(/,/g, '')))

export const inputCls =
  'w-full rounded-2xl bg-paper px-4 py-3.5 text-base text-ink ring-1 ring-ink/15 outline-none transition placeholder:text-stone/60 focus:ring-2 focus:ring-green aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-600'
