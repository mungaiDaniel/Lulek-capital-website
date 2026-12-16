import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { company } from '../content'

const href = `${company.whatsapp}?text=${encodeURIComponent('Hello Lulek Capital, I\'d like to book a consultation.')}`

/** Floating WhatsApp button. Hidden while the #contact section is on screen (it already has the same options). */
export default function WhatsAppButton() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1800) // let the page settle before it appears
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    let raf = 0
    const check = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = document.getElementById('contact')
        if (!el) return setHidden(false)
        const r = el.getBoundingClientRect()
        setHidden(r.top < window.innerHeight && r.bottom > 0)
      })
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    const mo = new MutationObserver(check) // lazy routes mount after the first render
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', check); window.removeEventListener('resize', check); mo.disconnect() }
  }, [pathname])

  return (
    <AnimatePresence>
      {ready && !hidden && (
        <motion.a
          key="wa"
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Lulek Capital on WhatsApp (opens in a new tab)"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 24 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 12 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          whileHover={reduce ? undefined : { scale: 1.06 }}
          className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#1FAF5A] px-4 text-white shadow-xl shadow-black/25 outline-none ring-offset-2 transition-colors hover:bg-[#189a4e] focus-visible:ring-2 focus-visible:ring-ink md:bottom-8 md:right-8"
        >
          <MessageCircle size={26} strokeWidth={1.8} aria-hidden />
          <span className="hidden pr-1 text-sm font-medium sm:inline">WhatsApp us</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
