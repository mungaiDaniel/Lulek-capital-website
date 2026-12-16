import { Services } from '../components/Sections'
import { PageHeader } from '../components/ui'

export default function ServicesPage() {
  return (
    <>
      <PageHeader query="financial charts desk" eyebrow="Services" title="Advisory for every stage of your financial life." sub="Investment, wealth and risk advisory, mortgage and real estate, diaspora liaison, tax, estate planning and ESG training." />
      <Services />
    </>
  )
}
