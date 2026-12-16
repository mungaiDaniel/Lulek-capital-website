import { useEffect, useId, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, ChevronDown, Clock, Eye, Globe, Mail, MapPin, MessageCircle, Umbrella, Video } from 'lucide-react'
import { PageSeo } from '../components/Seo'
import Photo from '../components/Photo'
import TeamPhoto from '../components/TeamPhoto'
import { Backdrop, Eyebrow, Img, Reveal, SectionHead } from '../components/ui'
import { company, diaspora, findService, findTeamMember, servicePath, team } from '../content'
import { cities, guessCity, isOfficeOpen, OFFICE, officeHoursIn, timeIn, type City } from '../lib/timezones'

const ICONS = { Eye, Building2, Umbrella } as const

const field = 'w-full rounded-2xl bg-white/5 px-5 py-4 text-base text-cream ring-1 ring-white/10 outline-none transition placeholder:text-cream/35 focus:ring-gold'
const label = 'mb-2 block font-mono text-[11px] uppercase tracking-widest text-cream/60'

/* ───────────── Hero ───────────── */
function Hero() {
  const img = findService('diaspora-liaison')?.image
  return (
    <header className="grain relative overflow-hidden bg-ink pb-20 pt-40 text-cream md:pb-28 md:pt-48">
      <div className="absolute inset-0" aria-hidden>
        {/* Local client image first; Unsplash stand-in until it is supplied. */}
        <Img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" fallback={<Photo query="african professional video call laptop city" />} />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-green/30 to-ink/60" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <Eyebrow light>{diaspora.eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">{diaspora.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">{diaspora.sub}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Regions we serve">
          {diaspora.regions.map((r) => (
            <li key={r} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-cream/85 ring-1 ring-white/15"><Globe size={13} className="text-gold-2" />{r}</li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#book" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-gold-2"><Video size={16} /> Book a video call</a>
          <a href={`${company.whatsapp}?text=${encodeURIComponent('Hello Lulek Capital, I am a Kenyan living abroad and would like to know more.')}`} className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-medium transition hover:bg-cream/10"><MessageCircle size={16} /> WhatsApp us</a>
        </div>
      </div>
    </header>
  )
}

/* ───────────── Pain points → solutions ───────────── */
function PainPoints() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="Why Kenyans abroad talk to us" title="From distance to clarity." sub="Three worries we hear often, and how Lulek can help with each." />
        <div className="mt-14 space-y-5">
          {diaspora.painPoints.map((p, i) => {
            const Icon = ICONS[p.icon as keyof typeof ICONS]
            const svc = findService(p.service)
            return (
              <Reveal key={p.pain} delay={i * 0.06}>
                <div className="grid overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/10 md:grid-cols-[1fr_auto_1fr]">
                  <div className="p-7 md:p-9">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-stone">The worry</p>
                    <h3 className="mt-3 font-display text-2xl leading-snug">{p.pain}</h3>
                    <p className="mt-3 text-stone">{p.painBody}</p>
                  </div>
                  <div className="hidden items-center md:flex" aria-hidden><ArrowRight className="mx-2 text-gold-deep" /></div>
                  <div className="bg-green p-7 text-cream md:p-9">
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-gold-2"><Icon size={15} /> How we help</p>
                    <h3 className="mt-3 font-display text-2xl leading-snug">{p.solution}</h3>
                    <p className="mt-3 text-cream/75">{p.solutionBody}</p>
                    {svc && (
                      <Link to={servicePath(svc.slug)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-medium ring-1 ring-cream/20 transition hover:bg-cream/20">
                        {svc.title} <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────── People ───────────── */
function People() {
  const jamine = findTeamMember('jamine-kipruto')
  const nairobi = team.filter((m) => m.slug !== 'jamine-kipruto' && m.group !== 'wealth-advisors')
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-2">
        {jamine && (
          <Reveal>
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-ink text-cream sm:flex-row lg:flex-col xl:flex-row">
              <div className="relative aspect-[3/4] w-full shrink-0 sm:w-56 lg:w-full xl:w-56">
                <TeamPhoto m={jamine} sizes="(min-width: 640px) 224px, 100vw" />
              </div>
              <div className="flex flex-col justify-center p-7 md:p-9">
                <Eyebrow light>Your advisor abroad</Eyebrow>
                <h2 className="mt-4 font-display text-3xl leading-tight">{jamine.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-gold-2"><MapPin size={14} /> Sweden · {jamine.role}</p>
                {jamine.bio && <p className="mt-4 text-cream/75">{jamine.bio}</p>}
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink transition hover:bg-gold-2">Book with {jamine.firstName}</a>
                </div>
              </div>
            </article>
          </Reveal>
        )}
        <Reveal delay={0.08}>
          <article className="flex h-full flex-col rounded-[28px] bg-white p-7 ring-1 ring-ink/10 md:p-9">
            <Eyebrow>Your team in Nairobi</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight">The people on the ground in Kenya.</h2>
            <p className="mt-3 text-stone">While your advisor is abroad, our Nairobi team handles the work on the ground.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {nairobi.map((m) => (
                <li key={m.slug} className="flex items-center gap-3 rounded-2xl bg-cream/70 p-3">
                  <span className="relative block h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-ink"><TeamPhoto m={m} sizes="44px" small /></span>
                  <span className="min-w-0"><span className="block truncate font-medium">{m.name}</span><span className="block text-xs leading-snug text-stone">{m.role}</span></span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6 text-sm text-stone">
              <p className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-green" />{company.address}</p>
              <Link to="/team" className="mt-4 inline-flex items-center gap-2 font-medium text-green hover:underline">Meet the whole team <ArrowRight size={15} /></Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Meeting time helper ───────────── */
function useNow(everyMs = 30_000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), everyMs)
    return () => clearInterval(id)
  }, [everyMs])
  return now
}

function MeetingHelper({ city, onCity }: { city: City; onCity: (c: City) => void }) {
  const now = useNow()
  const selectId = useId()
  const h = useMemo(() => officeHoursIn(city.tz, now), [city.tz, now])
  const open = isOfficeOpen(now)
  const shift = (n: number) => (n === 0 ? '' : n > 0 ? ' (next day)' : ' (previous day)')
  const left = (h.openMin / 1440) * 100
  const width = ((h.closeMin - h.openMin) / 1440) * 100
  const days = 'Mon – Fri'

  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead eyebrow="Meeting time helper" title="When can we speak?" sub="Choose your city to see our Nairobi office hours in your own time." />
          <div className="mt-8 max-w-sm">
            <label htmlFor={selectId} className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-stone">Your city</label>
            <div className="relative">
              <select
                id={selectId}
                value={city.name}
                onChange={(e) => onCity(cities.find((c) => c.name === e.target.value) ?? cities[0])}
                className="w-full appearance-none rounded-2xl bg-white px-5 py-4 pr-12 text-base ring-1 ring-ink/15 outline-none transition focus:ring-2 focus:ring-green"
              >
                {cities.map((c) => <option key={c.name}>{c.name}</option>)}
              </select>
              <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone" />
            </div>
          </div>
        </div>

        <Reveal>
          <div className="rounded-[28px] bg-green p-7 text-cream md:p-9" aria-live="polite">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-gold-2"><Clock size={14} /> Office hours · {days}</p>
            <p className="mt-5 font-display text-5xl leading-none md:text-6xl">
              {h.open} <span className="text-gold-2">–</span> {h.close}
            </p>
            <p className="mt-3 text-cream/80">
              in <strong className="font-medium text-cream">{city.name}</strong> time ({h.offset}){shift(h.openDayShift) || shift(h.closeDayShift)}
            </p>
            <p className="mt-1 text-sm text-cream/60">That is {String(OFFICE.openHour).padStart(2, '0')}:00 – {OFFICE.closeHour}:00 in Nairobi (Africa/Nairobi).</p>

            {/* 24-hour bar for the visitor's local day */}
            <div className="mt-7" aria-hidden>
              <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
                <span className="absolute inset-y-0 rounded-full bg-gold" style={{ left: `${left}%`, width: `${Math.max(width, 0)}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-cream/50"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-sm">
              <p className="text-cream/80">It is <strong className="font-medium text-cream">{timeIn(city.tz, now)}</strong> in {city.name}.</p>
              <p className="inline-flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-emerald-400' : 'bg-cream/40'}`} />{open ? 'Our Nairobi office is open now' : 'Our Nairobi office is closed right now'}</p>
            </div>
            {/* TODO-confirm: office hours are not in the brief (open question 7). */}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Book a video call (form variant) ───────────── */
const COUNTRIES = ['United Kingdom', 'Sweden', 'Germany', 'Netherlands', 'Ireland', 'Norway', 'Denmark', 'Finland', 'France', 'United States', 'Canada', 'United Arab Emirates', 'Qatar', 'Saudi Arabia', 'Kuwait', 'South Africa']
const METHODS = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, hint: 'WhatsApp number (with country code)', type: 'tel' },
  { id: 'email', label: 'Email', icon: Mail, hint: 'Email address', type: 'email' },
  { id: 'video', label: 'Video call', icon: Video, hint: 'Email or phone for the call link', type: 'text' },
] as const
const WINDOWS = ['Morning (08:00 – 12:00)', 'Afternoon (12:00 – 17:00)', 'Evening (17:00 – 21:00)']

function BookForm({ city }: { city: City }) {
  const [method, setMethod] = useState<(typeof METHODS)[number]['id']>('video')
  const [sent, setSent] = useState(false)
  const active = METHODS.find((m) => m.id === method)!
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true) } // TODO: connect to a backend / email

  return (
    <section id="book" className="grain relative scroll-mt-4 overflow-hidden bg-ink py-24 text-cream md:py-32">
      <Backdrop opacity="opacity-[0.12]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-moss/50 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead light eyebrow="Book a video call" title={<>Let’s talk, <span className="text-gold">wherever you are.</span></>} sub="Tell us where you are and how you would like to be reached. We will suggest a time that works across both our time zones." />
          <ul className="mt-10 space-y-4 text-cream/80">
            <li className="flex items-center gap-3"><Video size={18} className="text-gold" /> Introductory call with a Lulek advisor</li>
            <li className="flex items-center gap-3"><MessageCircle size={18} className="text-gold" /> Reply by WhatsApp, email or video, your choice</li>
            <li className="flex items-center gap-3"><Clock size={18} className="text-gold" /> Times shown in {city.name} time</li>
          </ul>
        </div>
        <Reveal>
          <form onSubmit={onSubmit} className="rounded-[32px] bg-white/[0.04] p-7 ring-1 ring-white/10 backdrop-blur md:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="d-name" className={label}>Full name</label>
                <input id="d-name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="d-country" className={label}>Country you live in</label>
                <input id="d-country" name="country" required list="d-countries" autoComplete="country-name" className={field} placeholder="e.g. Sweden" />
                <datalist id="d-countries">{COUNTRIES.map((c) => <option key={c} value={c} />)}</datalist>
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className={label}>Preferred contact method</legend>
              <div className="grid grid-cols-3 gap-2">
                {METHODS.map((m) => (
                  <label key={m.id} className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-3 py-3.5 text-sm ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold ${method === m.id ? 'bg-gold text-ink ring-gold' : 'bg-white/5 text-cream/80 ring-white/10 hover:bg-white/10'}`}>
                    <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="sr-only" />
                    <m.icon size={16} /> {m.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor="d-contact" className={label}>{active.hint}</label>
              <input id="d-contact" name="contact" required type={active.type} className={field} placeholder={active.hint} />
            </div>

            <div className="mt-6">
              <label htmlFor="d-time" className={label}>Best time to reach you ({city.name} time)</label>
              <div className="relative">
                <select id="d-time" name="bestTime" defaultValue={WINDOWS[0]} className={`${field} appearance-none pr-12`}>
                  {WINDOWS.map((w) => <option key={w} className="text-ink">{w}</option>)}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-cream/50" />
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="d-topic" className={label}>What would you like to discuss? (optional)</label>
              <div className="relative">
                <select id="d-topic" name="topic" defaultValue="" className={`${field} appearance-none pr-12`}>
                  <option value="" className="text-ink">Not sure yet</option>
                  {diaspora.painPoints.map((p) => { const s = findService(p.service); return s && <option key={s.id} value={s.slug} className="text-ink">{s.title}</option> })}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-cream/50" />
              </div>
            </div>

            <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 font-medium text-ink transition hover:bg-gold-2"><Video size={18} /> Request a video call</button>
            <p className="mt-4 text-center text-xs text-cream/50">Demo form — not connected yet.</p>
            <p role="status" className="mt-3 text-center text-sm text-gold-2">{sent ? 'Thank you. (Demo only: this request has not been sent yet. Please also message us on WhatsApp or email.)' : ''}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── FAQ accordion ───────────── */
function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHead center eyebrow="Questions" title="Good to know." />
        {/* DRAFT — client to approve. Answers are deliberately general: no legal or tax promises. */}
        <div className="mt-12 divide-y divide-ink/10 rounded-[28px] bg-white ring-1 ring-ink/10">
          {diaspora.faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-p${i}`}
                    id={`${uid}-b${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-xl transition hover:text-green focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-green md:px-8"
                  >
                    {f.q}
                    <ChevronDown size={20} className={`shrink-0 text-green transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-b${i}`} className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden"><p className="px-6 pb-6 text-stone md:px-8">{f.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-6 text-center text-xs leading-relaxed text-stone">{diaspora.faqDisclaimer}</p>
      </div>
    </section>
  )
}

export default function DiasporaPage() {
  const [city, setCity] = useState<City>(guessCity)
  return (
    <>
      <PageSeo
        title="Diaspora Liaison for Kenyans abroad | Lulek Capital"
        description="Kenyans in Europe, the UK, the US and the Gulf: invest back home with confidence. Meet your advisor abroad, see our office hours in your time zone and book a video call with Lulek Capital."
        path="/diaspora"
      />
      <Hero />
      <PainPoints />
      <People />
      <MeetingHelper city={city} onCity={setCity} />
      <BookForm city={city} />
      <Faq />
    </>
  )
}
