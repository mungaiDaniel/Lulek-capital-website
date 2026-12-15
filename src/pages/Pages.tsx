import { About, Approach, Contact, Funds, Insights, Partners, Solutions, Team, Testimonials } from '../components/Sections'
import Hero from '../components/Hero'
import { PageHeader } from '../components/ui'

export const Home = () => (
  <>
    <Hero />
    <Partners />
    <Funds />
    <Testimonials />
  </>
)

export const AboutPage = () => (
  <>
    <PageHeader query="corporate glass building" eyebrow="About us" title="Built on trust, driven by research." sub="Who we are, what we stand for, and the values behind every portfolio." />
    <About />
    <Testimonials />
  </>
)

export const SolutionsPage = () => (
  <>
    <PageHeader query="financial charts desk" eyebrow="Solutions" title="Investment solutions for every goal." sub="From daily-liquidity money market funds to long-term equity and institutional mandates." />
    <Solutions />
    <Funds />
  </>
)

export const ApproachPage = () => (
  <>
    <PageHeader query="business strategy planning" eyebrow="Our approach" title="A disciplined, five-step process." sub="How we turn your goals into a portfolio built to last." />
    <Approach />
  </>
)

export const TeamPage = () => (
  <>
    <PageHeader query="business team meeting" eyebrow="Leadership" title="Meet the team." sub="Experienced investors and advisors working for you." />
    <Team />
  </>
)

export const InsightsPage = () => (
  <>
    <PageHeader query="stock market analysis" eyebrow="Insights" title="Research & market views." sub="Commentary, outlooks and education from our investment desk." />
    <Insights />
  </>
)

export const ContactPage = () => (
  <>
    <PageHeader video eyebrow="Contact" title="Let’s talk about your goals." />
    <Contact />
  </>
)
