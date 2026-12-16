import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { hero, stats } from '../content'
import { Button, Counter, Eyebrow } from './ui'

const MotionLink = motion.create(Link)
const ease = [0.22, 1, 0.36, 1] as const

// Advisory snapshot: the client at the centre, connected to partner institutions (decorative diagram, no financial data)
const PARTNERS = 13
const W = 460, H = 250, CX = W / 2, CY = H / 2
const nodes = Array.from({ length: PARTNERS }, (_, i) => {
  const a = (i / PARTNERS) * Math.PI * 2 - Math.PI / 2
  return { x: CX + Math.cos(a) * 188, y: CY + Math.sin(a) * 98 }
})
const services = ['Investment', 'Wealth', 'Risk & Insurance', 'Mortgage', 'Diaspora']

function SnapshotCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.1, delay: 0.5, ease }}
      className="relative"
    >
      <div className="absolute -inset-10 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/15 backdrop-blur-2xl">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">Advisory snapshot</p>
          <p className="mt-2 font-display text-3xl text-cream sm:text-4xl">One client, many institutions.</p>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label="Diagram: the client at the centre, connected to 13 partner institutions">
          <ellipse cx={CX} cy={CY} rx="188" ry="98" fill="none" stroke="white" strokeOpacity=".08" strokeDasharray="3 5" />
          {nodes.map((n, i) => (
            <motion.line key={`l${i}`} x1={CX} y1={CY} x2={n.x} y2={n.y} stroke="#E3C58F" strokeOpacity=".55" strokeWidth="1.4"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9 + i * 0.07, duration: 0.9, ease }} />
          ))}
          {nodes.map((n, i) => (
            <motion.circle key={`n${i}`} cx={n.x} cy={n.y} r="6" fill="#0E3524" stroke="#E3C58F" strokeWidth="1.6"
              initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${n.x}px ${n.y}px` }} transition={{ delay: 1.2 + i * 0.07 }} />
          ))}
          <motion.circle cx={CX} cy={CY} r="34" fill="#C29554" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${CX}px ${CY}px` }} transition={{ delay: 0.7, type: 'spring', stiffness: 160, damping: 14 }} />
          <motion.text x={CX} y={CY + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#0E3524" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>You</motion.text>
        </svg>
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">Multi-manager access · 13 partner institutions</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {services.map((k, i) => (
            <motion.span key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 + i * 0.08 }}
              className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-cream/80 ring-1 ring-white/10">
              {k}
            </motion.span>
          ))}
        </div>
      </div>

      {/* floating chips — a nod to ALA's hero tags */}
      {[
        { t: 'Multi-manager access', c: '-left-8 top-24' },
        { t: 'Tailored to you', c: '-right-6 bottom-28' },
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
    <section id="top" className="grain relative overflow-hidden bg-ink pb-16 pt-36 text-cream md:pb-20 md:pt-44">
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
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Eyebrow light>{hero.eyebrow}</Eyebrow>
          </motion.div>
          <h1 className="mt-7 font-display text-[10.5vw] leading-[0.98] tracking-tight lg:text-[3.9rem] xl:text-[4.9rem]">
            {hero.title.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? 'text-gold' : ''}`}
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
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="ghost">{hero.secondary.label}</Button>
          </motion.div>
          <MotionLink
            to="/about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-10 inline-flex items-center gap-3 text-sm text-cream/50 hover:text-cream"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-cream/20"><ArrowUpRight size={15} /></span>
            Regulated by the Insurance Regulatory Authority (Kenya) and ICIFA
          </MotionLink>
        </div>
        <SnapshotCard />
      </div>

      {/* stats strip */}
      <div className="relative mx-auto mt-24 max-w-7xl px-6">
        <div className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-8 ${i > 0 ? 'md:border-l md:border-white/10 md:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-white/10 pl-6 md:pl-8' : ''}`}>
              <p className="font-display text-4xl text-cream md:text-5xl">
                {s.value !== undefined ? <Counter value={s.value} suffix={s.suffix} /> : s.text}
              </p>
              <p className="mt-2 text-sm text-cream/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <span className="brand-band absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  )
}
