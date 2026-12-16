import { PageSeo } from '../components/Seo'
import { Button, PageHeader } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <PageSeo title="Page not found | Lulek Capital" description="This page could not be found." path="/404" noindex />
      <PageHeader eyebrow="404" title="We couldn’t find that page." sub="The link may be old or mistyped." />
      <section className="bg-paper py-20">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-6">
          <Button href="/" variant="ink">Back to home</Button>
          <Button href="/services" variant="ghostDark">Explore services</Button>
        </div>
      </section>
    </>
  )
}
