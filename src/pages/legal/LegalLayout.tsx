import type { ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'
import { PageSeo } from '../../components/Seo'
import { Eyebrow } from '../../components/ui'

export type LegalSection = { heading: string; body: ReactNode }

/**
 * Shared shell for /privacy, /terms and /complaints.
 * TODO: remove the DRAFT banner and the noindex flag only after the client's lawyer has reviewed and approved the text.
 */
export default function LegalLayout({ title, path, description, intro, sections }: {
  title: string; path: string; description: string; intro: ReactNode; sections: LegalSection[]
}) {
  return (
    <>
      <PageSeo title={`${title} | Lulek Capital`} description={description} path={path} noindex />
      <header className="bg-ink pb-14 pt-36 text-cream md:pt-44">
        <div className="mx-auto max-w-3xl px-6">
          <Eyebrow light>Legal</Eyebrow>
          <h1 className="mt-6 font-display text-5xl leading-tight md:text-6xl">{title}</h1>
        </div>
      </header>

      <div role="note" className="border-y-2 border-amber-500 bg-amber-100 text-amber-950">
        <div className="mx-auto flex max-w-3xl items-start gap-3 px-6 py-4">
          <TriangleAlert className="mt-0.5 shrink-0" size={22} aria-hidden />
          <p className="font-medium"><strong className="font-semibold">DRAFT — requires legal review before launch.</strong> This text is a working draft prepared for review. It is not legal advice and has not been approved.</p>
        </div>
      </div>

      <article className="bg-paper py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-sm text-stone">Last updated: [PLACEHOLDER: date to be added when approved]</p>
          <div className="mt-6 text-lg leading-relaxed text-ink/85">{intro}</div>
          <nav aria-label="On this page" className="mt-10 rounded-2xl bg-cream p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-stone">On this page</p>
            <ol className="mt-3 list-inside list-decimal space-y-1.5 text-green">
              {sections.map((s, i) => <li key={s.heading}><a href={`#s${i + 1}`} className="underline-offset-2 hover:underline">{s.heading}</a></li>)}
            </ol>
          </nav>
          <div className="mt-12 space-y-12">
            {sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-28">
                <h2 className="font-display text-3xl leading-tight">{i + 1}. {s.heading}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-ink/80 [&_a]:text-green [&_a]:underline [&_li]:mt-1.5 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </>
  )
}
