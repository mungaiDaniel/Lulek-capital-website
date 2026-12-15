import { motion, useInView, useMotionValue, useSpring } from 'motion/react'
import { Link } from 'react-router-dom'
import Photo from './Photo'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Lulek Capital home">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden>
        <rect x="0.5" y="0.5" width="33" height="33" rx="9" className={light ? 'fill-white/5 stroke-white/20' : 'fill-ink stroke-ink'} />
        <path d="M11 8v18h12" stroke="#c8a25c" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M17 8v12h6" stroke={light ? '#f6f1e7' : '#f6f1e7'} strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
      </svg>
      <span className={`font-display text-[22px] leading-none tracking-tight ${light ? 'text-cream' : 'text-ink'}`}>
        Lulek<span className="text-brass">.</span>
        <span className={`ml-1.5 font-mono text-[10px] uppercase tracking-[0.25em] align-middle ${light ? 'text-cream/50' : 'text-stone'}`}>Capital</span>
      </span>
    </Link>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] ${light ? 'text-brass-2' : 'text-moss'}`}>
      <span className="h-px w-6 bg-brass" />
      {children}
    </span>
  )
}

export function SectionHead({ eyebrow, title, sub, light = false, center = false }: { eyebrow: string; title: ReactNode; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl ${light ? 'text-cream' : 'text-ink'}`}>{title}</h2>
      {sub && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-cream/65' : 'text-stone'}`}>{sub}</p>}
    </Reveal>
  )
}

export function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { duration: 2200, bounce: 0 })
  const [display, setDisplay] = useState('0')
  const decimals = value % 1 === 0 ? 0 : 1

  useEffect(() => { if (inView) mv.set(value) }, [inView, value, mv])
  useEffect(() => spring.on('change', (v) => setDisplay(v.toLocaleString('en-KE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }))), [spring, decimals])

  return <span ref={ref} className="tabular-nums">{prefix}{display}{suffix}</span>
}

export function Button({ children, href = '/', variant = 'brass', className = '' }: { children: ReactNode; href?: string; variant?: 'brass' | 'ghost' | 'ink' | 'ghostDark'; className?: string }) {
  const styles = {
    brass: 'bg-brass text-ink hover:bg-brass-2',
    ink: 'bg-ink text-cream hover:bg-moss',
    ghost: 'border border-cream/25 text-cream hover:bg-cream/10',
    ghostDark: 'border border-ink/20 text-ink hover:bg-ink/5',
  }[variant]
  return (
    <Link to={href} className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 ${styles} ${className}`}>
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </Link>
  )
}

export function PageHeader({ eyebrow, title, sub, query, video = false }: { eyebrow: string; title: ReactNode; sub?: string; query?: string; video?: boolean }) {
  return (
    <header className="grain relative overflow-hidden bg-ink pb-20 pt-40 text-cream md:pb-28 md:pt-48">
      <div className="absolute inset-0" aria-hidden>
        {query && <Photo query={query} />}
        {video && (
          <video className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" autoPlay muted loop playsInline preload="metadata" poster="/videos/hero-poster.jpg">
            <source src="/videos/hero-small.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/videos/hero-medium.mp4" type="video/mp4" />
          </video>
        )}
        <div className="pointer-events-none absolute inset-0 bg-ink/70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-moss/60 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/65">{sub}</p>}
      </div>
    </header>
  )
}
