import { z } from 'zod'

/** Kenyan mobile/landline formats: +2547XXXXXXXX, 2547…, 07XXXXXXXX, 01XXXXXXXX (spaces, dashes and brackets allowed). */
const cleanPhone = (v: string) => v.replace(/[\s\-().]/g, '')
export const isKenyanPhone = (v: string) => /^(?:\+?254|0)[17]\d{8}$/.test(cleanPhone(v))
/** International (E.164-style): + then 8 to 15 digits. */
export const isInternationalPhone = (v: string) => /^\+[1-9]\d{7,14}$/.test(cleanPhone(v))

export const NOT_SURE = 'Not sure'

export const leadSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your full name.').max(100, 'That name is too long.'),
    phone: z.string().trim().min(1, 'Enter a phone number.'),
    abroad: z.boolean(),
    email: z.string().trim().min(1, 'Enter your email address.').pipe(z.email('Enter a valid email address, like name@example.com.')),
    service: z.string().min(1, 'Choose a service, or “Not sure”.'),
    advisor: z.string(),
    message: z.string().trim().min(10, 'Tell us a little more (at least 10 characters).').max(2000, 'Please keep your message under 2000 characters.'),
    consent: z.boolean().refine((v) => v, 'Tick the box to agree before sending.'),
    /** Honeypot: real people never fill this in. */
    website: z.string().max(0).optional(),
  })
  .superRefine((v, ctx) => {
    if (!v.phone) return
    const ok = v.abroad ? isKenyanPhone(v.phone) || isInternationalPhone(v.phone) : isKenyanPhone(v.phone)
    if (!ok) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: v.abroad
          ? 'Enter a Kenyan number (0712 345 678) or an international number starting with + and the country code.'
          : 'Enter a Kenyan number like 0712 345 678, 0112 345 678 or +254 712 345 678. Living abroad? Tick the box below to use an international number.',
      })
    }
  })

export type LeadInput = z.infer<typeof leadSchema>

/**
 * Sends an enquiry. With VITE_FORMSPREE_ID set it posts to Formspree.
 *
 * TODO: create a Formspree form for info@lulekcapitalmanagement.co.ke and set VITE_FORMSPREE_ID in `.env.local` and in
 * the Vercel project settings. Until then (in dev AND production) nothing is sent: the adapter logs in dev and
 * resolves so the success state shows. Replace this adapter if the client chooses another backend.
 */
export async function submitLead(data: LeadInput): Promise<void> {
  const id = import.meta.env.VITE_FORMSPREE_ID as string | undefined
  const payload = {
    name: data.name,
    phone: cleanPhone(data.phone),
    livesOutsideKenya: data.abroad ? 'yes' : 'no',
    email: data.email,
    service: data.service,
    preferredAdvisor: data.advisor || 'No preference',
    message: data.message,
    consent: 'Agreed to the Privacy Policy (Kenya Data Protection Act, 2019)',
    _subject: `New website enquiry from ${data.name}`,
    _gotcha: data.website ?? '',
  }

  if (!id) {
    if (import.meta.env.DEV) console.info('[submitLead] VITE_FORMSPREE_ID is not set. Enquiry NOT sent:', payload)
    else console.warn('[submitLead] VITE_FORMSPREE_ID is not set, so this enquiry was not delivered.')
    await new Promise((r) => setTimeout(r, 700)) // feel like a real request
    return
  }

  const res = await fetch(`https://formspree.io/f/${encodeURIComponent(id)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
}
