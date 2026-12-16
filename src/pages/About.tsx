import { About, WhyChooseUs } from '../components/Sections'
import { PageHeader } from '../components/ui'

export default function AboutPage() {
  return (
    <>
      <PageHeader query="corporate glass building" eyebrow="About us" title="Trust is earned in the details." sub="Who we are, what we stand for, and the values behind every client relationship." />
      <About />
      <WhyChooseUs />
    </>
  )
}
