import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarCheck, Clock, MessageCircle } from 'lucide-react'
import {
  company, findService, servicePath, howItWorks, leadAdvisorFor, relatedServices, serviceDetails, services, type Service,
} from '../content'
import { PageSeo } from '../components/Seo'
import TeamPhoto from '../components/TeamPhoto'
import { serviceIcons } from '../components/serviceIcons'
import { Backdrop, Button, Eyebrow, Img, Reveal, SectionHead, StockFallback } from '../components/ui'
import NotFound from './NotFound'

const whatsappLink = (s: Service) =>
  `${company.whatsapp}?text=${encodeURIComponent(`Hello Lulek Capital, I would like to know more about ${s.title}.`)}`

function Hero({ s }: { s: Service }) {
  const Icon = serviceIcons[s.icon]
  return (
    <header className="grain relative overflow-hidden bg-ink pb-20 pt-40 text-cream md:pb-28 md:pt-48">
      <div className="absolute inset-0" aria-hidden>
        <Img
          src={s.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          fallback={<StockFallback query={s.stock} />}
        />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-green/20 to-ink/50" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <Link to="/services" className="inline-flex items-center gap-2 text-sm text-cream/70 transition hover:text-cream"><ArrowLeft size={16} /> All services</Link>
        <div className="mt-8 flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold text-ink"><Icon size={26} strokeWidth={1.6} /></span>
          <Eyebrow light>Service</Eyebrow>
        </div>
        <h1 className="mt-6 max-w-4xl font-display text-[2.6rem] leading-[1.03] tracking-tight sm:text-6xl md:text-7xl">{s.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">{s.summary}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/contact">Book a consultation</Button>
          <a href={whatsappLink(s)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-medium text-cream transition hover:bg-cream/10"><MessageCircle size={16} /> WhatsApp us</a>
        </div>
      </div>
    </header>
  )
}

function ComingSoon({ s }: { s: Service }) {
  return (
    <section className="bg-paper py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl rounded-[32px] border border-dashed border-green/40 bg-white p-10 text-center md:p-14">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green/10 text-green"><Clock size={24} strokeWidth={1.5} /></span>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-green">Full details coming soon</p>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">We’re preparing the full details for {s.title}.</h2>
          <p className="mt-4 text-stone">In the meantime, talk to us. We’ll be glad to explain how we can help.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="ink">Talk to us</Button>
            <a href={whatsappLink(s)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-ink/5"><MessageCircle size={16} /> WhatsApp us</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = findService(slug)
  if (!s) return <NotFound />

  const detail = serviceDetails[s.id]
  const advisor = leadAdvisorFor(s.id)
  const related = (relatedServices[s.id] ?? []).map((id) => services.find((x) => x.id === id)).filter((x): x is Service => Boolean(x))
  const description = s.draft
    ? `${s.summary} Full details coming soon. Talk to Lulek Capital Management in Nairobi to find out more.`
    : `${s.summary} ${s.points.join(', ')}. Lulek Capital Management, Nairobi.`

  return (
    <>
      <PageSeo title={`${s.title} | Lulek Capital`} description={description} path={`/services/${s.slug}`} />
      <Hero s={s} />

      {s.draft || !detail ? (
        <ComingSoon s={s} />
      ) : (
        <>
          {/* What we help with */}
          <section className="bg-paper py-24 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
              <SectionHead eyebrow="What we help with" title="How we support you." />
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {s.points.map((point, i) => {
                  const Icon = serviceIcons[detail.help[i].icon]
                  return (
                    <Reveal key={point} delay={i * 0.07} className="h-full">
                      <div className="h-full rounded-3xl border border-ink/10 bg-white p-7">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green/10 text-green"><Icon size={22} strokeWidth={1.6} /></span>
                        <h3 className="mt-5 font-display text-2xl leading-tight">{point}</h3>
                        {/* DRAFT — client to approve */}
                        <p className="mt-3 text-sm leading-relaxed text-stone">{detail.help[i].text}</p>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Who it's for */}
          <section className="bg-cream py-24 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
              <SectionHead eyebrow="Who it’s for" title="Is this right for you?" />
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {detail.personas.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.08} className="h-full">
                    <div className="h-full rounded-3xl bg-green p-8 text-cream">
                      <span className="font-mono text-xs text-gold-2">0{i + 1}</span>
                      <h3 className="mt-5 font-display text-2xl">{p.title}</h3>
                      {/* DRAFT — client to approve */}
                      <p className="mt-3 text-cream/80">{p.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* How it works */}
      <section className={`py-24 md:py-32 ${s.draft ? 'bg-cream' : 'bg-paper'}`}>
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="How it works" title="Four simple steps." />
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {howItWorks.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08} className="h-full">
                <li className="relative h-full rounded-3xl border border-ink/10 bg-white p-7">
                  <span className="font-display text-5xl text-gold-deep/40">{i + 1}</span>
                  <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Lead advisor */}
      <section className="bg-cream py-24 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHead eyebrow="Your lead advisor" title="Who you’ll speak to." />
          <Reveal className="mt-10 grid items-center gap-8 rounded-[32px] border border-ink/10 bg-white p-6 sm:grid-cols-[220px_1fr] sm:p-8">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-ink">
              <TeamPhoto m={advisor} sizes="220px" />
            </div>
            <div>
              <p className="font-display text-3xl">{advisor.name}</p>
              <p className="mt-1 text-sm font-medium text-green">{advisor.role}</p>
              {advisor.bio && <p className="mt-4 leading-relaxed text-stone">{advisor.bio}</p>}
              <div className="mt-6"><Button href={`/contact?advisor=${advisor.slug}`} variant="ink">Speak to {advisor.name.replace(/^(FA\.|CPA)\s+/, '').split(' ')[0]}</Button></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA + related */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-cream md:py-28">
        <Backdrop opacity="opacity-[0.12]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-moss/50 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow light>Next step</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">Ready to talk about <span className="text-gold">{s.title.toLowerCase()}</span>?</h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-medium text-ink transition hover:bg-gold-2"><CalendarCheck size={17} /> Book a consultation</Link>
              <a href={whatsappLink(s)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-7 py-4 text-sm font-medium transition hover:bg-cream/10"><MessageCircle size={17} /> WhatsApp us</a>
            </div>
          </div>

          <div className="mt-20 border-t border-white/10 pt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-2">Related services</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((r) => {
                const RIcon = serviceIcons[r.icon]
                return (
                  <Link key={r.id} to={servicePath(r.slug)} className="group flex items-center gap-4 rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10 transition hover:bg-white/10">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-gold-2"><RIcon size={20} strokeWidth={1.6} /></span>
                    <span className="font-display text-xl leading-tight">{r.title}</span>
                    <ArrowRight size={18} className="ml-auto shrink-0 text-cream/40 transition group-hover:translate-x-1 group-hover:text-gold-2" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
