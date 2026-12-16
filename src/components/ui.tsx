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

// TODO(client): a vector logo (SVG/AI/EPS/PDF) is still pending. Drop it at public/assets/brand/logo.svg and it is
// picked up automatically; until then we fall back to the raster crop taken from the business card.
const LOGO_SVG = '/assets/brand/logo.svg'
const LOGO_PNG = '/assets/brand/lulek-logo-from-card.png'

export function Logo({ light = false }: { light?: boolean }) {
  const [src, setSrc] = useState(LOGO_SVG)
  // `light` = placed on a dark background. The raster logo has a white background, so on dark the whole lockup
  // sits in a small rounded cream badge; mix-blend-multiply makes the white background melt into the badge.
  return (
    <Link
      to="/"
      aria-label="Lulek Capital Management home"
      className={`group inline-flex items-center gap-2.5 ${light ? 'rounded-full bg-cream py-1.5 pl-2 pr-4 shadow-lg shadow-black/20' : ''}`}
    >
      <img
        src={src}
        onError={() => setSrc((cur) => (cur === LOGO_SVG ? LOGO_PNG : cur))}
        alt=""
        width={44}
        height={32}
        className="h-8 w-auto mix-blend-multiply"
      />
      <span className="leading-none">
        <span className="block font-display text-[21px] tracking-tight text-green">Lulek</span>
        <span className="mt-0.5 block font-mono text-[8.5px] uppercase tracking-[0.2em] text-stone">Capital Management</span>
      </span>
    </Link>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] ${light ? 'text-gold-2' : 'text-green'}`}>
      <span className="h-px w-6 bg-gold" />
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

export function Button({ children, href = '/', variant = 'gold', className = '' }: { children: ReactNode; href?: string; variant?: 'gold' | 'ghost' | 'ink' | 'ghostDark'; className?: string }) {
  const styles = {
    gold: 'bg-gold text-ink hover:bg-gold-2',
    ink: 'bg-ink text-cream hover:bg-green',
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
        <Backdrop opacity="opacity-60" />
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

/** Local client image with a graceful fallback (placeholder) when the file is missing, so we never show a broken image. */
/** The client's cityscape photo (from the company profile) as a dimmed section background. Decorative. */
export function Backdrop({ opacity = 'opacity-25', className = '' }: { opacity?: string; className?: string }) {
  return <img src="/assets/backdrop/city.jpg" alt="" aria-hidden loading="lazy" decoding="async" className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${opacity} ${className}`} />
}

/** Fallback for a missing local image: the neutral placeholder with an Unsplash stock photo (if one loads) on top. */
export function StockFallback({ query, children, index = 0, credit = 'link' }: { query: string; children?: ReactNode; index?: number; credit?: 'link' | 'text' }) {
  return (
    <>
      {children ?? <div className="placeholder-img-dark absolute inset-0" />}
      <Photo query={query} index={index} credit={credit} />
    </>
  )
}

export function Img({ src, alt, className = '', fallback }: { src?: string | null; alt: string; className?: string; fallback: ReactNode }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) return <>{fallback}</>
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={className} />
}
