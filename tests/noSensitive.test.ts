import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

// Guard: the client's KRA PIN, Tax Compliance Certificate (TCC) and certificate images must never appear on the site.
// (docs/CLIENT_BRIEF.md holds them for internal reference and is not part of the published site.)
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f: string) => {
    const p = path.join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

const published = [...walk('src'), ...walk('public'), 'index.html']
const textFiles = published.filter((f) => /\.(tsx?|css|html|svg|txt|xml|json|md)$/i.test(f) && !/\.test\.ts$/.test(f))

describe('published site never exposes sensitive tax documents', () => {
  it('has no KRA PIN, TCC or tax-certificate text in source or public files', () => {
    const offenders: string[] = []
    for (const f of textFiles) {
      const s = readFileSync(f, 'utf8')
      if (/\b[AP]\d{9}[A-Z]\b/.test(s) || /\bKRA\b/.test(s) || /\bTCC\b/.test(s) || /tax compliance/i.test(s)) offenders.push(f)
    }
    expect(offenders).toEqual([])
  })
  it('has no certificate images in public/', () => {
    const imgs = walk('public').filter((f) => /\.(png|jpe?g|webp|pdf)$/i.test(f) && /cert|tcc|kra|compliance/i.test(path.basename(f)))
    expect(imgs).toEqual([])
  })
})
