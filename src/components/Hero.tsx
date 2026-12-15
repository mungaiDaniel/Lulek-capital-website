import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, TrendingUp } from 'lucide-react'
import { hero, stats } from '../content'
import { Button, Counter, Eyebrow } from './ui'

const MotionLink = motion.create(Link)
const ease = [0.22, 1, 0.36, 1] as const

// Smooth placeholder performance line
const pts = [8, 14, 12, 22, 19, 28, 26, 35, 33, 44, 41, 52, 58, 55, 66, 72]
const W = 460, H = 170
const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i / (pts.length - 1)) * W},${H - (p / 80) * H}`).join(' ')

function PortfolioCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.1, delay: 0.5, ease }}
      className="relative"
    >
      <div className="absolute -inset-10 rounded-full bg-brass/20 blur-3xl" />
      <div className="relative rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/15 backdrop-blur-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">Sample portfolio</p>
            <p className="mt-2 font-display text-3xl text-cream sm:text-4xl">KES 2,486,920</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-sage/20 px-3 py-1 text-xs font-medium text-sage">
            <TrendingUp size={14} /> +18.4%
          </span>
        </div>

        <svg viewBox={`0 0 ${W} ${H + 10}`} className="mt-6 w-full">
          <defs>
            <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#c8a25c" stopOpacity=".35" />
              <stop offset="1" stopColor="#c8a25c" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="white" strokeOpacity=".07" strokeDasharray="3 5" />
          ))}
          <motion.path d={`${path} L${W},${H} L0,${H} Z`} fill="url(#fill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }} />
          <motion.path d={path} fill="none" stroke="#e3c88f" strokeWidth="2.5" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 2, ease }} />
          <motion.circle cx={W} cy={H - (72 / 80) * H} r="5" fill="#e3c88f" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.7 }} />
        </svg>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {[['Fixed income', '42%'], ['Equities', '33%'], ['Money market', '25%']].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
              <p className="text-[11px] text-cream/50">{k}</p>
              <p className="mt-1 font-mono text-lg text-cream">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* floating chips — a nod to ALA's hero tags */}
      {[
        { t: 'Smart allocation', c: '-left-8 top-24' },
        { t: 'Expert oversight', c: '-right-6 bottom-28' },
      ].map((chip, i) => (
        <motion.span
          key={chip.t}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{ delay: 1.4 + i * 0.3, y: { repeat: Infinity, duration: 5 + i, ease: 'easeInOut' } }}
          className={`absolute ${chip.c} hidden rounded-full bg-cream px-4 py-2 text-xs font-medium text-ink shadow-xl md:block`}
        >
          ● {chip.t}
        </motion.span>
      ))}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden bg-ink pb-10 pt-36 text-cream md:pt-44">
      {/* background film: Dubai skyline at dusk (Pixabay #111204) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <img src="/videos/hero-poster.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay muted loop playsInline preload="metadata"
          poster="/videos/hero-poster.jpg"
        >
          <source src="/videos/hero-small.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero-medium.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-ink/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>

      {/* ambient gradients */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-moss/60 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-brass/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Eyebrow light>{hero.eyebrow}</Eyebrow>
          </motion.div>
          <h1 className="mt-7 font-display text-[3.4rem] leading-[0.98] tracking-tight sm:text-7xl xl:text-[5.6rem]">
            {hero.title.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? 'text-brass' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-cream/65"
          >
            {hero.sub}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }} className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact">{hero.primary}</Button>
            <Button href="/solutions" variant="ghost">{hero.secondary}</Button>
          </motion.div>
          <MotionLink
            to="/about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-10 inline-flex items-center gap-3 text-sm text-cream/50 hover:text-cream"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-cream/20"><ArrowUpRight size={15} /></span>
            Licensed &amp; regulated · Licence details placeholder
          </MotionLink>
        </div>
        <PortfolioCard />
      </div>

      {/* stats strip */}
      <div className="relative mx-auto mt-24 max-w-7xl px-6">
        <div className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-8 ${i > 0 ? 'md:border-l md:border-white/10 md:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-white/10 pl-6 md:pl-8' : ''}`}>
              <p className="font-display text-4xl text-cream md:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-cream/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
