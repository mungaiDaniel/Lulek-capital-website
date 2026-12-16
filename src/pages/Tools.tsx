import { PageSeo } from '../components/Seo'
import { Tools } from '../components/Tools'
import { PageHeader } from '../components/ui'

export default function ToolsPage() {
  return (
    <>
      <PageSeo
        title="Planning tools | Lulek Capital"
        description="Free planning tools from Lulek Capital: a Kenyan mortgage affordability calculator, a “What cover do I need?” quiz and a savings goal planner. For illustration only."
        path="/tools"
      />
      <PageHeader query="calculator planning finance desk" eyebrow="Tools" title="Planning tools." sub="Simple estimates to help you prepare for a conversation with an advisor." />
      <Tools />
    </>
  )
}
