import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { company, servicePath, services } from '../content'
import { Backdrop, Logo } from './ui'

const YEAR = new Date().getFullYear()

const heading = 'font-mono text-[11px] uppercase tracking-widest text-gold-2'
const list = 'mt-4 space-y-2.5 text-cream/70'
const link = 'transition hover:text-cream focus-visible:text-cream'

const companyLinks = [
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Diaspora', to: '/diaspora' },
  { label: 'Insights', to: '/insights' },
]
const legalLinks = [
  { label: 'Privacy policy', to: '/privacy' },
  { label: 'Terms of use', to: '/terms' },
  { label: 'Complaints', to: '/complaints' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <Backdrop opacity="opacity-[0.07]" />
      {/* Brand diagonal band on the top edge */}
      <span className="brand-band relative" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between">
          <Logo light />
          <p className="max-w-md text-cream/65 md:text-right">{company.tagline}</p>
        </div>

        <div className="grid gap-12 py-14 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Services">
            <p className={heading}>Services</p>
            <ul className={list}>
              {services.map((s) => <li key={s.id}><Link to={servicePath(s.slug)} className={link}>{s.title}</Link></li>)}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className={heading}>Company</p>
            <ul className={list}>
              {companyLinks.map((l) => <li key={l.to}><Link to={l.to} className={link}>{l.label}</Link></li>)}
            </ul>
          </nav>

          <div>
            <p className={heading}>Contact</p>
            <address className={`${list} not-italic`}>
              {company.phones.map((p) => <p key={p.href}><a href={p.href} className={link}>{p.display}</a></p>)}
              {company.emails.map((e) => <p key={e.address}><a href={`mailto:${e.address}`} className={`break-all ${link}`}>{e.address}</a></p>)}
              <p className="flex items-start gap-2 pt-1"><MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden /><span>{company.address}<br />{company.poBox}</span></p>
            </address>
            <Link to="/contact?intent=account" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-gold-2">Open account <ArrowRight size={15} /></Link>
          </div>

          <nav aria-label="Legal">
            <p className={heading}>Legal</p>
            <ul className={list}>
              {legalLinks.map((l) => <li key={l.to}><Link to={l.to} className={link}>{l.label}</Link></li>)}
            </ul>
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/10 py-8 text-xs leading-relaxed text-cream/60">
          <p>{company.legal} is incorporated in Kenya (Reg. No. {company.registrationNo}) and regulated by the Insurance Regulatory Authority (Kenya) and ICIFA.</p>
          {/* TODO: replace with the real numbers once the client supplies them (brief open question 2). */}
          <p>IRA licence no.: [PLACEHOLDER: to be provided] · ICIFA membership no.: [PLACEHOLDER: to be provided]</p>
          <p>Investments carry risk. The value of investments can go down as well as up. Advice is tailored to individual circumstances.</p>
          <p>© {YEAR} {company.legal}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
