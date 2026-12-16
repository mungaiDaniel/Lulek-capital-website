import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { servicePath, services, type Service } from '../content'
import { serviceIcons } from './serviceIcons'
import { Img, Reveal, SectionHead, StockFallback } from './ui'

function Visual({ s, className = '' }: { s: Service; className?: string }) {
  const Icon = serviceIcons[s.icon]
  return (
    <Img
      src={s.image}
      alt={s.title}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      fallback={<StockFallback query={s.stock} credit="text"><div className="placeholder-img-dark absolute inset-0 grid place-items-center"><Icon size={64} strokeWidth={1} className="text-gold-2/70" /></div></StockFallback>}
    />
  )
}

/** Desktop: list on the left, large image + description on the right, crossfading as the active service changes. */
function SplitView() {
  const [active, setActive] = useState(0)
  const s = services[active]
  const Icon = serviceIcons[s.icon]
  return (
    <div className="hidden gap-8 lg:grid lg:grid-cols-[0.8fr_1.2fr]">
      <ul className="flex flex-col gap-1" role="tablist" aria-label="Services">
        {services.map((item, i) => {
          const RowIcon = serviceIcons[item.icon]
          const on = i === active
          return (
            <li key={item.id} role="presentation">
              <button
                role="tab"
                aria-selected={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="relative flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left"
              >
                {on && (
                  <motion.span layoutId="service-active" className="absolute inset-0 rounded-2xl bg-white/10 ring-1 ring-gold/50" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${on ? 'bg-gold text-ink' : 'bg-white/5 text-gold-2'}`}><RowIcon size={20} strokeWidth={1.6} /></span>
                <span className={`relative font-display text-xl leading-tight transition-colors ${on ? 'text-cream' : 'text-cream/60'}`}>{item.title}</span>
                <ArrowRight size={18} className={`relative ml-auto shrink-0 transition-all ${on ? 'translate-x-0 text-gold-2 opacity-100' : '-translate-x-2 opacity-0'}`} />
              </button>
            </li>
          )
        })}
      </ul>

      <div className="relative h-[560px] overflow-hidden rounded-[32px] bg-ink-2 ring-1 ring-white/10" aria-live="polite">
        <AnimatePresence initial={false}>
          <motion.div
            key={s.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Visual s={s} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 p-9">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-ink"><Icon size={22} strokeWidth={1.6} /></span>
              <h3 className="mt-5 font-display text-4xl leading-tight">{s.title}</h3>
              <p className="mt-3 max-w-xl text-cream/80">{s.summary}</p>
              {s.draft ? (
                <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-cream/70"><Clock size={13} /> Details coming soon</p>
              ) : (
                <ul className="mt-5 grid max-w-xl gap-x-6 gap-y-2 text-sm text-cream/85 sm:grid-cols-2">
                  {s.points.map((p) => <li key={p} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold-2" />{p}</li>)}
                </ul>
              )}
              <Link to={servicePath(s.slug)} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition hover:bg-gold-2">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/** Mobile/tablet: horizontal snap-scroll carousel with prev/next buttons. */
function Carousel() {
  const ref = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const go = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const slide = el.firstElementChild as HTMLElement | null
    const step = slide ? slide.offsetWidth + 16 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }
  const onScroll = () => {
    const el = ref.current
    const slide = el?.firstElementChild as HTMLElement | null
    if (!el || !slide) return
    setIndex(Math.min(services.length - 1, Math.round(el.scrollLeft / (slide.offsetWidth + 16))))
  }

  return (
    <div className="lg:hidden">
      <div ref={ref} onScroll={onScroll} className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2" tabIndex={0} aria-label="Services carousel">
        {services.map((s) => {
          const Icon = serviceIcons[s.icon]
          return (
            <Link key={s.id} to={servicePath(s.slug)} className="group w-[82%] shrink-0 snap-center overflow-hidden rounded-[28px] bg-white/[0.05] ring-1 ring-white/10 sm:w-[60%]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Visual s={s} />
                <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-xl bg-ink/80 text-gold-2 backdrop-blur"><Icon size={19} strokeWidth={1.6} /></span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-2">{s.draft ? 'Details coming soon' : 'Learn more'} <ArrowRight size={15} /></span>
              </div>
            </Link>
          )
        })}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <p className="font-mono text-xs tracking-widest text-cream/60">{String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</p>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} disabled={index === 0} aria-label="Previous service" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/25 transition hover:bg-white/10 disabled:opacity-30"><ChevronLeft size={20} /></button>
          <button onClick={() => go(1)} disabled={index === services.length - 1} aria-label="Next service" className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink transition hover:bg-gold-2 disabled:opacity-40"><ChevronRight size={20} /></button>
        </div>
      </div>
    </div>
  )
}

export default function ServicesExplorer() {
  return (
    <section id="services" className="grain relative overflow-hidden bg-ink py-24 text-cream md:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-moss/40 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead light eyebrow="Our services" title={<>Everything you need to<br /><span className="text-gold">grow and protect</span> your wealth.</>} />
          <Reveal>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-medium transition hover:bg-cream/10">All services <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <div className="mt-14">
          <SplitView />
          <Carousel />
        </div>
      </div>
    </section>
  )
}
