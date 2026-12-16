import { Insights } from '../components/Sections'
import { PageHeader } from '../components/ui'
import { insights } from '../content'

export default function InsightsPage() {
  return (
    <>
      <PageHeader query="stock market analysis" eyebrow="Insights" title={insights.title} sub="Practical guides from our advisers, on the way." />
      <Insights />
    </>
  )
}
