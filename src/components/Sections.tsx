import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight, Check, Clock, ShieldCheck,
} from 'lucide-react'
import Photo from './Photo'
import { about, insights, servicePath, services, values, whyChooseUs } from '../content'
import { Button, Eyebrow, Img, Reveal, SectionHead, StockFallback } from './ui'
import { serviceIcons } from './serviceIcons'

const ICONS = serviceIcons

/* ─────────────── About ─────────────── */
export function About() {
  return (
    <section id="about" className="bg-paper py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        <Reveal className="relative">
          {/* No client office/team photo yet: Unsplash stand-in. Replace with a client photo when supplied. */}
          <div className="placeholder-img relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Photo query="modern office team" orientation="portrait" />
          </div>
          <div className="absolute -bottom-8 -right-4 w-60 rounded-3xl bg-ink p-6 text-cream shadow-2xl md:-right-8">
            <p className="font-display text-3xl leading-tight text-gold">{about.badge}</p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <SectionHead eyebrow="Who we are" title={<>{about.title[0]}<br />{about.title[1]}</>} sub={about.paragraph} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.1} className="rounded-3xl border border-ink/10 bg-white p-7">
              <Eyebrow>Mission</Eyebrow>
              <p className="mt-4 font-display text-lg leading-snug">{about.mission}</p>
            </Reveal>
            <Reveal delay={0.2} className="rounded-3xl bg-green p-7 text-cream">
              <Eyebrow light>Vision</Eyebrow>
              <p className="mt-4 font-display text-lg leading-snug">{about.vision}</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-7xl px-6">
        <div className="grid gap-px overflow-hidden rounded-[32px] bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className="group bg-paper p-10 transition-colors duration-500 hover:bg-ink">
              <span className="font-mono text-xs text-gold-deep">0{i + 1}</span>
              <h3 className="mt-6 font-display text-3xl transition-colors group-hover:text-cream">{v.title}</h3>
              <p className="mt-3 text-stone transition-colors group-hover:text-cream/70">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Why choose us ─────────────── */
export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-cream py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Img
              src={whyChooseUs.image}
              alt="Business advisory meeting"
              className="absolute inset-0 h-full w-full object-cover"
              fallback={
                <StockFallback query={whyChooseUs.stock}>
                  <div className="placeholder-img-dark absolute inset-0 grid place-items-center">
                    <ShieldCheck size={56} strokeWidth={1.2} className="text-gold-2" />
                  </div>
                </StockFallback>
              }
            />
          </div>
        </Reveal>
        <div>
          <SectionHead eyebrow={whyChooseUs.eyebrow} title={whyChooseUs.title} sub={whyChooseUs.intro} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {whyChooseUs.benefits.map((b, i) => {
              const Icon = ICONS[b.icon]
              return (
                <Reveal key={b.title} delay={i * 0.08} className="rounded-3xl border border-ink/10 bg-white p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green/10 text-green"><Icon size={22} strokeWidth={1.6} /></span>
                  <p className="mt-5 font-display text-xl leading-snug">{b.title}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Services ─────────────── */
export function Services() {
  return (
    <section id="services" className="grain relative bg-ink py-28 text-cream md:py-36">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead light eyebrow="Our services" title={<>Everything you need to<br /><span className="text-gold">grow and protect</span> your wealth.</>} />
          <Reveal><Button href="/contact" variant="ghost">Book a consultation</Button></Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon]
            return (
              <Reveal key={s.id} delay={(i % 4) * 0.07} className="h-full">
                <Link to={servicePath(s.slug)} className="block h-full">
                <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white/[0.04] ring-1 ring-white/10 transition-colors hover:bg-white/[0.07]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img
                      src={s.image}
                      alt={s.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      fallback={<StockFallback query={s.stock} credit="text"><div className="placeholder-img-dark absolute inset-0 grid place-items-center"><Icon size={40} strokeWidth={1.2} className="text-gold-2/80" /></div></StockFallback>}
                    />
                    <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-xl bg-ink/80 text-gold-2 backdrop-blur"><Icon size={19} strokeWidth={1.6} /></span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/70">{s.summary}</p>
                    {s.draft ? (
                      <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream/60 ring-1 ring-white/15">
                        <Clock size={12} /> Details coming soon
                      </p>
                    ) : (
                      <ul className="mt-5 space-y-2 text-sm text-cream/80">
                        {s.points.map((p) => (
                          <li key={p} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-gold-2" />{p}</li>
                        ))}
                      </ul>
                    )}
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-gold-2">Learn more <ArrowRight size={15} /></span>
                  </div>
                </motion.article>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── Insights (coming soon) ─────────────── */
const INSIGHT_PHOTOS = ['world map travel', 'family home protection', 'house keys home']

export function Insights() {
  return (
    <section id="insights" className="bg-paper py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Upcoming topics" title="What we’ll be writing about." sub={insights.intro} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {insights.topics.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article>
                {/* No client photo for this slot: Unsplash stand-in. */}
                <div className="placeholder-img relative aspect-[16/11] overflow-hidden rounded-[24px]">
                  <Photo query={INSIGHT_PHOTOS[i % INSIGHT_PHOTOS.length]} index={i} />
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-cream/90 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">Upcoming</span>
                </div>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-green">{p.cat}</p>
                <h3 className="mt-3 font-display text-2xl leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-stone">{p.teaser}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
