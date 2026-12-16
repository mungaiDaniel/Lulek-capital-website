import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, Quote, X } from 'lucide-react'
import { ceoQuote, team, teamGroups, type TeamMember } from '../content'
import TeamPhoto from './TeamPhoto'
import { Eyebrow, Reveal, SectionHead } from './ui'

type Open = (m: TeamMember, trigger: HTMLElement) => void

/* ───────────── Profile dialog (native <dialog>: focus trap, Esc to close, inert background) ───────────── */
function ProfileDialog({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (!d.open) d.showModal()
    document.body.style.overflow = 'hidden'
    // Unmounting removes the element (and its modal state); calling close() here would fire onClose and
    // clear the selection again under StrictMode's double-invoked effects.
    return () => { document.body.style.overflow = '' }
  }, [])

  const group = teamGroups.find((g) => g.id === member.group)

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose} // fires on Esc and on d.close()
      onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close() }} // click on the backdrop
      className="team-dialog m-auto max-h-[92vh] w-[min(92vw,780px)] overflow-auto rounded-[28px] bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid gap-6 p-6 sm:grid-cols-[240px_1fr] sm:gap-8 sm:p-8">
        <button
          type="button"
          autoFocus
          onClick={() => ref.current?.close()}
          aria-label="Close profile"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink/5 transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
        >
          <X size={20} />
        </button>
        <div className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-[22px] bg-ink sm:w-full">
          <TeamPhoto m={member} sizes="240px" />
        </div>
        <div className="flex flex-col justify-center sm:pr-10">
          {group && <Eyebrow>{group.label}</Eyebrow>}
          <h2 id={titleId} className="mt-4 font-display text-4xl leading-tight">{member.name}</h2>
          <p className="mt-1 text-sm font-medium text-green">{member.role}</p>
          {member.bio ? (
            <p className="mt-5 leading-relaxed text-stone">{member.bio}</p>
          ) : (
            <dl className="mt-5 text-sm">
              <dt className="font-mono text-[11px] uppercase tracking-widest text-stone">Area of focus</dt>
              <dd className="mt-1 text-base text-ink">{member.focus}</dd>
            </dl>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/contact?advisor=${member.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-green px-6 py-3.5 text-sm font-medium text-cream transition hover:bg-ink"
            >
              <CalendarCheck size={16} /> Book with {member.firstName}
            </Link>
            <button type="button" onClick={() => ref.current?.close()} className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium transition hover:bg-ink/5">Close</button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

/* ───────────── CEO feature card ───────────── */
function FeatureCard({ m, onOpen }: { m: TeamMember; onOpen: Open }) {
  return (
    <Reveal>
      <div className="grid overflow-hidden rounded-[32px] bg-ink text-cream lg:grid-cols-[0.8fr_1.2fr]">
        <button
          type="button"
          onClick={(e) => onOpen(m, e.currentTarget)}
          aria-haspopup="dialog"
          aria-label={`Open profile: ${m.name}`}
          className="team-card group relative aspect-[3/4] w-full overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold lg:aspect-auto lg:min-h-[560px]"
        >
          <TeamPhoto m={m} sizes="(min-width: 1024px) 40vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
          <span className="team-duotone pointer-events-none absolute inset-0 bg-green opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60 group-focus-visible:opacity-60" aria-hidden />
        </button>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <Eyebrow light>Leadership</Eyebrow>
          <h3 className="mt-5 font-display text-4xl leading-tight md:text-5xl">{m.name}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-gold-2">{m.role}</p>
          {m.bio && <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">{m.bio}</p>}

          {/* DRAFT quote — client to supply */}
          <figure className="mt-8 max-w-xl border-l-2 border-gold pl-5">
            <Quote size={22} className="text-gold-2" strokeWidth={1.4} />
            {ceoQuote ? (
              <blockquote className="mt-2 font-display text-2xl leading-snug">“{ceoQuote}”</blockquote>
            ) : (
              <p className="mt-2 text-sm italic text-cream/60">A message from our CEO will appear here.</p>
            )}
          </figure>

          <div className="mt-9 flex flex-wrap gap-3">
            <button type="button" onClick={(e) => onOpen(m, e.currentTarget)} aria-haspopup="dialog" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-gold-2">
              Read full profile <ArrowRight size={16} />
            </button>
            <Link to={`/contact?advisor=${m.slug}`} className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-medium transition hover:bg-cream/10">
              Book with {m.firstName}
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/* ───────────── Grid card ───────────── */
function MemberCard({ m, onOpen }: { m: TeamMember; onOpen: Open }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(m, e.currentTarget)}
      aria-haspopup="dialog"
      className="team-card group block w-full rounded-[24px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
    >
      <span className="team-frame relative block aspect-[3/4] overflow-hidden rounded-[24px] bg-ink shadow-none transition duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-green/25 group-focus-visible:-translate-y-2 group-focus-visible:shadow-2xl group-focus-visible:shadow-green/25">
        <TeamPhoto m={m} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" />
        <span className="team-duotone pointer-events-none absolute inset-0 bg-green opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60 group-focus-visible:opacity-60" aria-hidden />
        <span className="pointer-events-none absolute bottom-4 left-4 inline-flex translate-y-3 items-center gap-1.5 rounded-full bg-cream px-3.5 py-1.5 text-xs font-medium text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          View profile <ArrowRight size={13} />
        </span>
      </span>
      <span className="mt-5 block font-display text-2xl leading-tight">{m.name}</span>
      <span className="mt-1 block text-sm font-medium text-green">{m.role}</span>
      {m.bio ? (
        <span className="mt-2 block text-sm leading-relaxed text-stone line-clamp-3">{m.bio}</span>
      ) : (
        <span className="mt-2 block text-sm text-stone">Focus: {m.focus}</span>
      )}
    </button>
  )
}

/* ───────────── Team section ───────────── */
export function Team() {
  const [selected, setSelected] = useState<TeamMember | null>(null)
  const trigger = useRef<HTMLElement | null>(null)

  const open: Open = (m, el) => { trigger.current = el; setSelected(m) }
  const close = () => {
    setSelected(null)
    const el = trigger.current
    requestAnimationFrame(() => el?.focus()) // return focus to whatever opened the dialog
  }

  const ceo = team.find((m) => m.role.startsWith('CEO'))

  return (
    <section id="team" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Our people" title="The people behind your portfolio." sub="Select a profile to read more, or book time with one of our advisers." />

        <div className="mt-16 space-y-20">
          {teamGroups.map((g) => {
            const members = team.filter((m) => m.group === g.id && m !== ceo)
            const withFeature = g.id === 'leadership' && ceo
            return (
              <div key={g.id}>
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-ink/10 pb-4">
                  <h3 className="font-display text-3xl md:text-4xl">{g.label}</h3>
                  <p className="text-sm text-stone">{g.blurb}</p>
                </div>
                {withFeature && <div className="mt-8"><FeatureCard m={ceo} onOpen={open} /></div>}
                <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {members.map((m, i) => (
                    <Reveal key={m.slug} delay={(i % 3) * 0.08}>
                      <MemberCard m={m} onOpen={open} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      {selected && <ProfileDialog member={selected} onClose={close} />}
    </section>
  )
}
