import { Link } from 'react-router-dom'
import Photo from './Photo'
import { motion } from 'motion/react'
import { ArrowUpRight, Building2, Clock, Compass, Landmark, Mail, MapPin, Phone, PieChart, Quote, ShieldCheck, Users, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = { Compass, PieChart, ShieldCheck, Landmark, Building2, Users }
import { useState } from 'react'
import { approach, company, funds, insights, partners, solutions, team, testimonials, values } from '../content'
import { Button, Eyebrow, Reveal, SectionHead } from './ui'

/* ─────────────── Partners marquee ─────────────── */
export function Partners() {
  const row = [...partners, ...partners]
  return (
    <section className="border-b border-ink/10 bg-cream py-10">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Trusted partners & regulators · logos placeholder</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-16">
          {row.map((p, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap font-display text-2xl text-ink/35">
              <span className="h-7 w-7 rounded-lg bg-ink/10" /> {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── About ─────────────── */
export function About() {
  return (
    <section id="about" className="bg-paper py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="placeholder-img relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Photo query="modern office team" orientation="portrait" />
          </div>
          <div className="absolute -bottom-8 -right-4 w-60 rounded-3xl bg-ink p-6 text-cream shadow-2xl md:-right-8">
            <p className="font-display text-5xl text-brass">20XX</p>
            <p className="mt-2 text-sm text-cream/70">Year licensed by the Capital Markets Authority (placeholder)</p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <SectionHead
            eyebrow="Who we are"
            title={<>A partner for every<br />shilling you invest.</>}
            sub="Placeholder — Lulek Capital Management Limited is a fund manager serving individual and institutional investors across Kenya. We widen access to capital markets with research-led, client-first investing."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.1} className="rounded-3xl border border-ink/10 bg-white p-7">
              <Eyebrow>Mission</Eyebrow>
              <p className="mt-4 font-display text-xl leading-snug">To promote financial well-being through inclusion and empowerment.</p>
            </Reveal>
            <Reveal delay={0.2} className="rounded-3xl bg-moss p-7 text-cream">
              <Eyebrow light>Vision</Eyebrow>
              <p className="mt-4 font-display text-xl leading-snug">To be East Africa’s fund manager of choice — built on trust and excellence.</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-7xl px-6">
        <div className="grid gap-px overflow-hidden rounded-[32px] bg-ink/10 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className="group bg-paper p-10 transition-colors duration-500 hover:bg-ink">
              <span className="font-mono text-xs text-brass">0{i + 1}</span>
              <h3 className="mt-6 font-display text-3xl transition-colors group-hover:text-cream">{v.title}</h3>
              <p className="mt-3 text-stone transition-colors group-hover:text-cream/60">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Solutions (bento) ─────────────── */
export function Solutions() {
  return (
    <section id="solutions" className="grain relative bg-ink py-28 text-cream md:py-36">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead light eyebrow="Investment solutions" title={<>Built around your goals,<br /><span className="text-brass">not our products.</span></>} />
          <Reveal><Button href="/contact" variant="ghost">Talk to an advisor</Button></Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-6">
          {solutions.map((s, i) => {
            const Icon = ICONS[s.icon]
            const span = ['md:col-span-4', 'md:col-span-2', 'md:col-span-2', 'md:col-span-4', 'md:col-span-3', 'md:col-span-3'][i]
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className={span}>
                <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-white/[0.04] p-8 ring-1 ring-white/10 transition-colors hover:bg-white/[0.07]">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brass/0 blur-3xl transition-all duration-700 group-hover:bg-brass/20" />
                  <div className="relative flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brass/15 text-brass"><Icon size={26} strokeWidth={1.5} /></span>
                    <span className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream/50 ring-1 ring-white/15">{s.tag}</span>
                  </div>
                  <div className="relative mt-10">
                    <h3 className="font-display text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-md pr-10 text-cream/60">{s.body}</p>
                  </div>
                  <ArrowUpRight className="absolute bottom-8 right-8 text-cream/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brass" />
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Funds table ─────────────── */
export function Funds() {
  return (
    <section className="bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Our funds" title="Find the fund that fits." sub="Placeholder fund names, yields and minimums. Past performance is not a guarantee of future returns." />
        <div className="mt-14 overflow-hidden rounded-[28px] border border-ink/10 bg-paper">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-6 border-b border-ink/10 px-8 py-4 font-mono text-[11px] uppercase tracking-widest text-stone md:grid">
            <span>Fund</span><span>Yield (p.a.)</span><span>Risk</span><span>Minimum</span><span />
          </div>
          {funds.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.06}>
              <Link to="/contact" className="group grid items-center gap-4 border-b border-ink/10 px-8 py-7 transition-colors last:border-0 hover:bg-white md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:gap-6">
                <div>
                  <p className="font-display text-2xl">{f.name}</p>
                  <p className="text-sm text-stone">{f.note}</p>
                </div>
                <p className="font-mono text-2xl text-moss">{f.yield}</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((r) => <span key={r} className={`h-2 w-6 rounded-full ${r <= f.risk ? 'bg-brass' : 'bg-ink/10'}`} />)}
                </div>
                <p className="font-mono text-sm">{f.min}</p>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-cream transition-transform group-hover:rotate-45"><ArrowUpRight size={18} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Approach ─────────────── */
export function Approach() {
  return (
    <section id="approach" className="bg-paper py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead eyebrow="How we do it" title={<>Discipline,<br />research &amp; governance.</>} sub="Placeholder — a research-led approach that pairs strong governance with expert insight and strategic partnerships." />
          <div className="placeholder-img mt-10 hidden aspect-video rounded-3xl lg:block" />
        </div>
        <div className="space-y-4">
          {approach.map((a, i) => (
            <Reveal key={a.n} delay={i * 0.05}>
              <div className="group flex gap-8 rounded-[28px] border border-ink/10 bg-white p-8 transition-all hover:border-brass hover:shadow-xl hover:shadow-brass/10 md:p-10">
                <span className="font-display text-6xl text-ink/10 transition-colors group-hover:text-brass">{a.n}</span>
                <div>
                  <h3 className="font-display text-3xl">{a.title}</h3>
                  <p className="mt-3 text-lg text-stone">{a.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Team ─────────────── */
export function Team() {
  return (
    <section id="team" className="bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Leadership" title="The people behind your portfolio." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="group">
                <div className="placeholder-img relative aspect-[3/4] overflow-hidden rounded-[24px]">
                  <Photo query="professional business portrait" orientation="portrait" index={i} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-5 left-5 translate-y-4 text-sm text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">View profile →</span>
                </div>
                <p className="mt-5 font-display text-2xl">{m.name}</p>
                <p className="text-sm text-stone">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Testimonials ─────────────── */
export function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  return (
    <section className="bg-moss py-28 text-cream md:py-36">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Quote className="mx-auto text-brass" size={44} strokeWidth={1.2} />
        <motion.blockquote key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mt-8 font-display text-3xl leading-tight md:text-5xl">
          “{t.quote}”
        </motion.blockquote>
        <p className="mt-8 text-cream/80">{t.name} <span className="text-cream/40">· {t.role}</span></p>
        <div className="mt-10 flex justify-center gap-2">
          {testimonials.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`}
              className={`h-2 rounded-full transition-all ${k === i ? 'w-10 bg-brass' : 'w-2 bg-cream/30'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Insights ─────────────── */
export function Insights() {
  return (
    <section id="insights" className="bg-paper py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow="Insights" title="Research & market views." />
          <Reveal><Button href="/insights" variant="ghostDark">All insights</Button></Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {insights.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <Link to="/insights" className="group block">
                <div className={`${i === 1 ? 'placeholder-img-dark' : 'placeholder-img'} relative aspect-[16/11] overflow-hidden rounded-[24px] transition-transform duration-500 group-hover:scale-[0.98]`}>
                  <Photo query={['finance stock market', 'economy growth city', 'investment planning'][i % 3]} index={i} />
                </div>
                <div className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-stone">
                  <span className="text-moss">{p.cat}</span> · {p.date}
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug group-hover:text-moss">{p.title}</h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── CTA + Contact ─────────────── */
export function Contact() {
  const field = 'w-full rounded-2xl text-base bg-white/5 px-5 py-4 text-cream placeholder:text-cream/35 ring-1 ring-white/10 outline-none transition focus:ring-brass'
  return (
    <section id="contact" className="grain relative overflow-hidden bg-ink py-28 text-cream md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-moss/50 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        <div>
          <SectionHead light eyebrow="Get started" title={<>Ready to start your<br /><span className="text-brass">investment journey?</span></>} sub="Placeholder — speak to a relationship manager today. No obligation, no jargon." />
          <div className="mt-12 space-y-5 text-cream/75">
            {[
              [Phone, company.phone],
              [Mail, company.email],
              [MapPin, company.address],
              [Clock, company.hours],
            ].map(([I, v], k) => {
              const Ico = I as LucideIcon
              return (
                <p key={k} className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15"><Ico size={17} className="text-brass" /></span>{v as string}</p>
              )
            })}
          </div>
        </div>
        <Reveal>
          <form onSubmit={(e) => e.preventDefault()} className="rounded-[32px] bg-white/[0.04] p-8 ring-1 ring-white/10 backdrop-blur md:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={field} placeholder="Full name" />
              <input className={field} placeholder="Phone number" />
            </div>
            <input className={`${field} mt-4`} placeholder="Email address" type="email" />
            <select className={`${field} mt-4 appearance-none`} defaultValue="">
              <option value="" disabled className="text-ink">I’m interested in…</option>
              {solutions.map((s) => <option key={s.title} className="text-ink">{s.title}</option>)}
            </select>
            <textarea className={`${field} mt-4 min-h-32`} placeholder="How can we help?" />
            <button className="mt-6 w-full rounded-full bg-brass py-4 font-medium text-ink transition hover:bg-brass-2">Request a call back →</button>
            <p className="mt-4 text-center text-xs text-cream/40">Demo form — not connected yet.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────── Footer ─────────────── */
export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="border-t border-white/10 py-16">
          <p className="font-display text-[15vw] leading-none tracking-tight text-cream/[0.06] md:text-[11rem]">Lulek Capital</p>
        </div>
        <div className="grid gap-10 border-t border-white/10 py-14 text-sm md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl">{company.legal}</p>
            <p className="mt-3 max-w-sm text-cream/50">{company.tagline}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-brass">Quick links</p>
            <ul className="mt-4 space-y-2 text-cream/60">
              {['About', 'Solutions', 'Approach', 'Team', 'Insights', 'Contact'].map((l) => <li key={l}><Link to={`/${l.toLowerCase()}`} className="hover:text-cream">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-brass">Legal</p>
            <ul className="mt-4 space-y-2 text-cream/60">
              {['Privacy policy', 'Terms of use', 'Complaints', 'Fund documents'].map((l) => <li key={l}><a href="#" className="hover:text-cream">{l}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-8 text-xs text-cream/40 md:flex-row">
          <p>© {new Date().getFullYear()} {company.legal}. All rights reserved.</p>
          <p>Regulated by the Capital Markets Authority (placeholder). Investments carry risk.</p>
        </div>
      </div>
    </footer>
  )
}
