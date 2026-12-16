import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useForm, useWatch, type FieldErrors } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, ChevronDown, Loader2, MessageCircle, Send, TriangleAlert } from 'lucide-react'
import { company, findTeamMember, services, team } from '../content'
import { leadSchema, NOT_SURE, submitLead, type LeadInput } from '../lib/leads'
import { COVERS, isCoverId } from '../lib/coverQuiz'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const inputCls = 'w-full rounded-2xl bg-white/5 px-5 py-4 text-base text-cream ring-1 ring-white/10 outline-none transition placeholder:text-cream/35 focus:ring-gold aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-300'
const labelCls = 'mb-2 block text-sm font-medium text-cream/85'

const LABELS: Record<string, string> = {
  name: 'Full name', phone: 'Phone number', email: 'Email address', service: 'Service', message: 'Message', consent: 'Consent',
}

function Field({ id, label, optional, error, hint, children }: { id: string; label: string; optional?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}{optional && <span className="ml-2 text-xs font-normal text-cream/50">(optional)</span>}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-xs text-cream/50">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-red-200"><TriangleAlert size={15} className="mt-0.5 shrink-0" />{error}</p>}
    </div>
  )
}

export default function ContactForm() {
  const [params] = useSearchParams()
  const advisorParam = findTeamMember(params.get('advisor'))?.slug ?? ''
  const intent = params.get('intent')
  const covers = (params.get('covers') ?? '').split(',').filter(isCoverId).map((id) => COVERS[id].label.toLowerCase())
  // Prefill from the Tools quiz (?intent=cover&covers=life,medical) or "Open account" (?intent=account).
  const intro = intent === 'account'
    ? 'I would like to open an account.'
    : intent === 'cover'
      ? `I used the “What cover do I need?” quiz${covers.length ? ` and would like to discuss: ${covers.join(', ')}.` : ' and would like to talk about my cover.'}`
      : ''
  const introService = intent === 'cover' ? (services.find((s) => s.slug === 'risk-management-insurance')?.title ?? '') : ''
  const [status, setStatus] = useState<Status>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const [showSummary, setShowSummary] = useState(false)

  const {
    register, handleSubmit, setFocus, reset, setValue, control, formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    shouldFocusError: false, // the error summary takes focus instead; each summary link focuses its field
    defaultValues: { name: '', phone: '', abroad: false, email: '', service: introService, advisor: advisorParam, message: intro, consent: false, website: '' },
  })

  // /contact?advisor=slug can change while the page is mounted (client-side navigation).
  useEffect(() => { setValue('advisor', advisorParam) }, [advisorParam, setValue])

  const abroad = useWatch({ control, name: 'abroad' })
  const errorEntries = Object.entries(errors).filter(([k]) => k !== 'website') as [keyof LeadInput, NonNullable<FieldErrors<LeadInput>[keyof LeadInput]>][]

  useEffect(() => { if (showSummary) summaryRef.current?.focus() }, [showSummary, errors])
  useEffect(() => { if (status === 'success' || status === 'error') resultRef.current?.focus() }, [status])

  const onValid = async (data: LeadInput) => {
    setShowSummary(false)
    setStatus('submitting')
    try {
      await submitLead(data)
      setStatus('success')
      reset({ name: '', phone: '', abroad: false, email: '', service: '', advisor: advisorParam, message: '', consent: false, website: '' })
    } catch {
      setStatus('error')
    }
  }
  const onInvalid = () => setShowSummary(true)

  const describe = (id: string, hasHint = false) => (errors[id.replace(/^c-/, '') as keyof LeadInput] ? `${id}-error` : hasHint ? `${id}-hint` : undefined)

  if (status === 'success') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-[32px] bg-white/[0.04] p-8 text-center outline-none ring-1 ring-white/10 md:p-12">
        <CheckCircle2 size={44} className="mx-auto text-gold" />
        <h3 className="mt-5 font-display text-3xl">Thank you. Your enquiry is in.</h3>
        <p className="mx-auto mt-3 max-w-md text-cream/70">A member of the Lulek Capital team will be in touch. For anything urgent, call {company.phones[0].display} or message us on WhatsApp.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setStatus('idle')} className="rounded-full border border-cream/25 px-6 py-3 text-sm font-medium transition hover:bg-cream/10">Send another enquiry</button>
          <a href={company.whatsapp} className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition hover:bg-gold-2"><MessageCircle size={16} /> WhatsApp us</a>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onValid, onInvalid)} noValidate aria-describedby={status === 'error' ? 'form-error' : undefined} className="rounded-[32px] bg-white/[0.04] p-7 ring-1 ring-white/10 backdrop-blur md:p-10">
      {/* Accessible error summary: focused on a failed submit, each item links to its field. */}
      {showSummary && errorEntries.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="group" aria-labelledby="error-summary-title" className="mb-8 rounded-2xl border border-red-300/50 bg-red-400/10 p-5 outline-none focus-visible:ring-2 focus-visible:ring-red-200">
          <h3 id="error-summary-title" className="font-display text-xl text-red-100">There is a problem</h3>
          <p className="mt-1 text-sm text-red-100/80">Please fix the following, then send again:</p>
          <ul className="mt-3 list-inside list-disc space-y-1 text-sm">
            {errorEntries.map(([k, e]) => (
              <li key={k}>
                <a href={`#c-${k}`} onClick={(ev) => { ev.preventDefault(); setFocus(k) }} className="text-red-100 underline underline-offset-2 hover:text-white">
                  <span className="font-medium">{LABELS[k] ?? k}:</span> {e.message as string}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === 'error' && (
        <div id="form-error" ref={resultRef} tabIndex={-1} role="alert" className="mb-8 rounded-2xl border border-red-300/50 bg-red-400/10 p-5 text-sm text-red-50 outline-none">
          <p className="font-medium">We couldn’t send your enquiry.</p>
          <p className="mt-1 text-red-100/85">Please check your connection and try again. Your details are still here. Or reach us directly on <a className="underline" href={company.phones[0].href}>{company.phones[0].display}</a> or at <a className="underline" href={`mailto:${company.emails[0].address}`}>{company.emails[0].address}</a>.</p>
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" {...register('website')} /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Full name" error={errors.name?.message}>
          <input id="c-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describe('c-name')} className={inputCls} {...register('name')} />
        </Field>
        <Field id="c-email" label="Email address" error={errors.email?.message}>
          <input id="c-email" type="email" autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby={describe('c-email')} className={inputCls} {...register('email')} />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="c-phone" label="Phone number" error={errors.phone?.message} hint={abroad ? 'Kenyan (0712 345 678) or international (+46 70 123 4567).' : 'For example 0712 345 678, 0112 345 678 or +254 712 345 678.'}>
          <input id="c-phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} aria-describedby={describe('c-phone', true)} className={inputCls} {...register('phone')} />
        </Field>
        <label className="mt-3 flex cursor-pointer items-center gap-3 text-sm text-cream/80">
          <input type="checkbox" className="h-5 w-5 rounded accent-[#C29554]" {...register('abroad')} /> I live outside Kenya
        </label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="c-service" label="Service of interest" error={errors.service?.message}>
          <div className="relative">
            <select id="c-service" aria-invalid={!!errors.service} aria-describedby={describe('c-service')} className={`${inputCls} appearance-none pr-12`} {...register('service')}>
              <option value="" className="text-ink">Choose a service…</option>
              {services.map((s) => <option key={s.id} value={s.title} className="text-ink">{s.title}</option>)}
              <option value={NOT_SURE} className="text-ink">{NOT_SURE}</option>
            </select>
            <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-cream/50" />
          </div>
        </Field>
        <Field id="c-advisor" label="Preferred advisor" optional>
          <div className="relative">
            <select id="c-advisor" className={`${inputCls} appearance-none pr-12`} {...register('advisor')}>
              <option value="" className="text-ink">No preference</option>
              {team.map((m) => <option key={m.slug} value={m.slug} className="text-ink">{m.name} · {m.role}</option>)}
            </select>
            <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-cream/50" />
          </div>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="c-message" label="How can we help?" error={errors.message?.message}>
          <textarea id="c-message" rows={5} aria-invalid={!!errors.message} aria-describedby={describe('c-message')} className={`${inputCls} min-h-32`} {...register('message')} />
        </Field>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-cream/80">
          <input id="c-consent" type="checkbox" aria-invalid={!!errors.consent} aria-describedby={describe('c-consent')} className="mt-1 h-5 w-5 shrink-0 rounded accent-[#C29554]" {...register('consent')} />
          <span>I agree that Lulek Capital Management Limited may use the details I provide to respond to my enquiry, as set out in the <Link to="/privacy" className="text-gold-2 underline underline-offset-2 hover:text-gold" target="_blank">Privacy Policy</Link>, in line with the Data Protection Act, 2019 (Kenya).</span>
        </label>
        {errors.consent && <p id="c-consent-error" className="mt-2 flex items-start gap-1.5 text-sm text-red-200"><TriangleAlert size={15} className="mt-0.5 shrink-0" />{errors.consent.message}</p>}
      </div>

      <button type="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'} className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 font-medium text-ink transition hover:bg-gold-2 disabled:cursor-wait disabled:opacity-70">
        {status === 'submitting' ? <><Loader2 size={18} className="animate-spin motion-reduce:animate-none" /> Sending…</> : <><Send size={17} /> Send enquiry</>}
      </button>
      <p className="mt-4 text-center text-xs text-cream/50">We’ll only use your details to reply to your enquiry.</p>
    </form>
  )
}
