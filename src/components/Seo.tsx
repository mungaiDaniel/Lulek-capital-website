import { useLocation } from 'react-router-dom'

const SITE = 'https://lulekcapital.co.ke'
const BASE = 'Lulek Capital'

const pages: Record<string, { title: string; description: string }> = {
  '/': { title: `${BASE} | Fund & Wealth Management, Nairobi`, description: 'Research-led fund and wealth management for individuals and institutions in Kenya: money market, fixed income, balanced and equity funds.' },
  '/about': { title: `About us | ${BASE}`, description: 'Our mission, vision and values: a Nairobi fund manager built on trust, transparency and research-led investing.' },
  '/solutions': { title: `Investment solutions | ${BASE}`, description: 'Investment strategy, portfolio and fund management, risk management, REITs and institutional mandates, plus our unit trust funds.' },
  '/approach': { title: `Our approach | ${BASE}`, description: 'A disciplined, research-led process that turns your goals, horizon and risk appetite into a portfolio built to last.' },
  '/team': { title: `Leadership team | ${BASE}`, description: 'Meet the investors and advisors behind Lulek Capital.' },
  '/insights': { title: `Insights & market views | ${BASE}`, description: 'Research, market commentary and investor education from the Lulek Capital investment desk.' },
  '/contact': { title: `Contact us | ${BASE}`, description: 'Speak to a relationship manager and start your investment journey with Lulek Capital in Nairobi.' },
}

/** React 19 hoists these tags into <head>. */
export default function Seo() {
  const { pathname } = useLocation()
  const key = pathname.replace(/\/+$/, '') || '/'
  const known = key in pages
  const p = pages[known ? key : '/']
  const url = `${SITE}${known ? key : '/'}`
  return (
    <>
      <title>{p.title}</title>
      <meta name="description" content={p.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={p.title} />
      <meta property="og:description" content={p.description} />
      <meta property="og:url" content={url} />
      {!known && <meta name="robots" content="noindex" />}
    </>
  )
}
