import { Team } from '../components/Team'
import { PageHeader } from '../components/ui'

export default function TeamPage() {
  return (
    <>
      <PageHeader query="business team meeting" eyebrow="Our team" title="Meet the team." sub="The people who look after your financial security." />
      <Team />
    </>
  )
}
