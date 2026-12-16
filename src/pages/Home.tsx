import Hero from '../components/Hero'
import ServicesExplorer from '../components/ServicesExplorer'
import Partners from '../components/Partners'
import { WhyChooseUs } from '../components/Sections'
import { Contact } from '../components/Contact'
import { Tools } from '../components/Tools'
import { TrustStrip } from '../components/TrustStrip'

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <ServicesExplorer />
      <WhyChooseUs />
      <Tools />
      <TrustStrip />
      <Contact home />
    </>
  )
}
