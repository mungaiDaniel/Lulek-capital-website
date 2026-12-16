/** Initials for a person's name, ignoring titles like "FA." and "CPA". */
export const initials = (name: string) =>
  name.replace(/^(FA\.|CPA)\s+/i, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()

/** Descriptive alt text for a team portrait. */
export const portraitAlt = (m: { name: string; role: string }) => `Portrait of ${m.name}, ${m.role} at Lulek Capital Management`
