import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { nav } from '../content'
import { Logo } from './ui'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          scrolled ? 'bg-ink/80 shadow-2xl shadow-ink/30 ring-1 ring-white/10 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <Logo light />
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <NavLink to={n.href} className={({ isActive }) => `rounded-full px-4 py-2 text-sm transition hover:bg-white/5 hover:text-cream ${isActive ? 'bg-white/10 text-cream' : 'text-cream/75'}`}>
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden rounded-full px-4 py-2 text-sm text-cream/75 hover:text-cream md:block">Client login</Link>
          <Link to="/contact" className="hidden rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-brass-2 sm:block">Open account</Link>
          <button onClick={() => setOpen(!open)} className="rounded-full p-2 text-cream lg:hidden" aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl bg-ink/95 p-4 ring-1 ring-white/10 backdrop-blur-xl lg:hidden"
          >
            {nav.map((n) => (
              <Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-display text-2xl text-cream hover:bg-white/5">
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-brass px-5 py-3.5 text-center font-medium text-ink">Open account</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
