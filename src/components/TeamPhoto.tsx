import { useState } from 'react'
import { initials, portraitAlt } from '../lib/text'
import type { TeamMember } from '../content'

/**
 * Responsive portrait that fills its (relative, fixed-aspect) parent. Uses the two WebP sizes written by
 * `npm run optimize:team` as a srcset, crops with object-position tuned per person, and falls back to an
 * initials placeholder if the files are not there yet.
 */
export default function TeamPhoto({ m, sizes, className = '', small = false }: { m: TeamMember; sizes: string; className?: string; small?: boolean }) {
  const [bad, setBad] = useState(false)
  if (bad) {
    return (
      <div role="img" aria-label={portraitAlt(m)} className="placeholder-img-dark absolute inset-0 grid place-items-center">
        <span className={`font-display text-gold-2/80 ${small ? 'text-sm' : 'text-6xl'}`}>{initials(m.name)}</span>
      </div>
    )
  }
  return (
    <img
      src={`${m.photo}-960.webp`}
      srcSet={`${m.photo}-480.webp 480w, ${m.photo}-960.webp 960w`}
      sizes={sizes}
      width={960}
      height={1280}
      alt={portraitAlt(m)}
      loading="lazy"
      decoding="async"
      onError={() => setBad(true)}
      style={{ objectPosition: m.facePosition }}
      className={`absolute inset-0 h-full w-full object-cover grayscale ${className}`}
    />
  )
}
