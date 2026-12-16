import { useState } from 'react'
import { partners, partnersIntro, type Partner } from '../content'
import { Reveal } from './ui'

/** Equal-size white tile. Logos sit on white so dark/coloured PNG backgrounds look consistent. */
function Tile({ p, hidden }: { p: Partner; hidden?: boolean }) {
  const [bad, setBad] = useState(false)
  const text = !p.showLogo || bad
  return (
    <li aria-hidden={hidden || undefined} className="partner-tile mr-5 flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-6 shadow-sm ring-1 ring-ink/5">
      {text ? (
        <span className="text-center font-display text-lg leading-tight text-ink/60">{p.name}</span>
      ) : (
        <img src={p.logo} alt={hidden ? '' : p.name} loading="lazy" onError={() => setBad(true)} className="partner-logo max-h-10 w-auto max-w-full object-contain" />
      )}
    </li>
  )
}

/** One marquee row: the real list once, then three aria-hidden copies so the loop (translate -50%) is seamless. */
function Row({ items, reverse, label }: { items: Partner[]; reverse?: boolean; label: string }) {
  return (
    <div className="partner-row overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul aria-label={label} className={`marquee-track flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {items.map((p) => <Tile key={p.name} p={p} />)}
        {[1, 2, 3].flatMap((n) => items.map((p) => <Tile key={`${n}-${p.name}`} p={p} hidden />))}
      </ul>
    </div>
  )
}

export default function Partners() {
  const visible = partners
  const mid = Math.ceil(visible.length / 2)
  return (
    <section className="border-b border-ink/10 bg-cream py-16 md:py-20" aria-labelledby="partners-title">
      <Reveal>
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 id="partners-title" className="font-display text-3xl leading-tight md:text-4xl">{partnersIntro.title}</h2>
          <p className="mt-4 text-stone">{partnersIntro.body}</p>
        </div>
      </Reveal>
      <div className="mt-10 space-y-5">
        <Row items={visible.slice(0, mid)} label="Partner institutions, first group" />
        <Row items={visible.slice(mid)} reverse label="Partner institutions, second group" />
      </div>
      <p className="mt-8 text-center text-xs text-stone">{partnersIntro.footnote}</p>
    </section>
  )
}
