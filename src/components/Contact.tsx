import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { company } from '../content'
import ContactForm from './ContactForm'
import { OfficeHours } from './OfficeStatus'
import { Backdrop, Reveal, SectionHead } from './ui'

const q = encodeURIComponent(company.mapsQuery)
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`
const embedUrl = `https://www.google.com/maps?q=${q}&output=embed`

const ring = 'grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-white/15'
const link = 'transition hover:text-gold-2 focus-visible:text-gold-2'

/** Lazy Google Maps embed. The static card underneath is what you see while it loads, or if the embed is blocked. */
function MapEmbed() {
  return (
    <div className="relative h-80 overflow-hidden rounded-[28px] bg-white/[0.06] ring-1 ring-white/10 md:h-96">
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <div>
          <MapPin className="mx-auto text-gold" size={32} />
          <p className="mt-3 font-display text-2xl">Find us in Nairobi</p>
          <p className="mt-1 text-cream/70">{company.address}</p>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-gold-2"><Navigation size={15} /> Get directions</a>
        </div>
      </div>
      <iframe
        title={`Map showing ${company.mapsQuery}`}
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  )
}

/** Contact section used on the homepage (home) and /contact. `id="contact"` also hides the floating WhatsApp button. */
export function Contact({ home = false }: { home?: boolean }) {
  return (
    <section id="contact" className="grain relative overflow-hidden bg-ink py-24 text-cream md:py-32">
      <Backdrop opacity="opacity-[0.12]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-moss/50 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead light eyebrow="Get in touch" title={<>Let’s talk about<br /><span className="text-gold">your financial goals.</span></>} sub="Tell us a little about what you need and we will be in touch. No obligation, no jargon." />
            <address className="mt-12 space-y-7 not-italic text-cream/80">
              <div className="flex items-start gap-4">
                <span className={ring}><Phone size={17} className="text-gold" /></span>
                <div className="space-y-1 pt-1.5">
                  {company.phones.map((p) => (
                    <p key={p.href}><a href={p.href} className={`font-medium text-cream ${link}`}>{p.display}</a>{p.primary && <span className="ml-2 text-xs text-cream/50">primary · WhatsApp</span>}</p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={ring}><Mail size={17} className="text-gold" /></span>
                <div className="space-y-1 pt-1.5">
                  {company.emails.map((e) => (
                    <p key={e.address}><a href={`mailto:${e.address}`} className={`break-all text-cream ${link}`}>{e.address}</a> <span className="text-xs text-cream/50">{e.label}</span></p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={ring}><MapPin size={17} className="text-gold" /></span>
                <div className="pt-1.5">
                  <p className="text-cream">{company.address}</p>
                  <p className="text-cream/60">{company.poBox}</p>
                  <a href={directionsUrl} target="_blank" rel="noreferrer" className={`mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold-2 underline-offset-4 hover:underline`}>Get directions <ExternalLink size={13} /></a>
                </div>
              </div>
              <OfficeHours />
            </address>
            {home && (
              // No client login until the client confirms one exists. "Open account" starts an enquiry instead.
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link to="/contact?intent=account" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-gold-2">Open account <ArrowRight size={16} /></Link>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-medium transition hover:bg-cream/10">Full contact page</Link>
              </div>
            )}
          </div>
          <Reveal><ContactForm /></Reveal>
        </div>
        <div className="mt-16"><MapEmbed /></div>
      </div>
    </section>
  )
}
