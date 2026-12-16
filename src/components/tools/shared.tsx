import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
import { DISCLAIMER, inputCls } from '../../lib/toolsUi'

export function Disclaimer({ className = '' }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-sm text-stone ${className}`}>
      <Info size={16} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden />
      <span>{DISCLAIMER}</span>
    </p>
  )
}

export function NumberField({
  id, label, value, onChange, prefix, suffix, hint, error, placeholder, step,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void
  prefix?: string; suffix?: string; hint?: ReactNode; error?: string; placeholder?: string; step?: string
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone">{prefix}</span>}
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={value}
          step={step}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${inputCls} ${prefix ? 'pl-14' : ''} ${suffix ? 'pr-12' : ''}`}
        />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-stone">{suffix}</span>}
      </div>
      {error ? <p id={`${id}-error`} className="mt-2 text-sm text-red-700">{error}</p> : hint && <p id={`${id}-hint`} className="mt-2 text-xs text-stone">{hint}</p>}
    </div>
  )
}

export function Stat({ label, value, big = false, tone = 'light' }: { label: string; value: string; big?: boolean; tone?: 'light' | 'dark' }) {
  return (
    <div>
      <p className={`font-mono text-[11px] uppercase tracking-widest ${tone === 'dark' ? 'text-gold-2' : 'text-stone'}`}>{label}</p>
      <p className={`mt-1 font-display leading-tight ${big ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>{value}</p>
    </div>
  )
}
