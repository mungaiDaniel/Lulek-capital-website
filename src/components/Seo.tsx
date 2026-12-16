import { useLocation } from 'react-router-dom'

export const SITE = 'https://www.lulekcapitalmanagement.co.ke'
const BASE = 'Lulek Capital'

const pages: Record<string, { title: string; description: string }> = {
  '/': { title: `${BASE} | Investment, Wealth & Risk Advisory, Nairobi`, description: 'Nairobi-based financial services firm offering investment advisory, wealth advisory and risk management to individuals and businesses across Eastern Africa and the diaspora.' },
  '/about': { title: `About us | ${BASE}`, description: 'Our mission, vision and values: a Nairobi financial services firm built on integrity, innovation, transparency and a client-centric approach.' },
  '/services': { title: `Our services | ${BASE}`, description: 'Investment advisory, wealth advisory, risk management and insurance, mortgage and real estate advisory, diaspora liaison, tax, estate planning and ESG training.' },
  '/team': { title: `Our team | ${BASE}`, description: 'Meet the leadership team behind Lulek Capital Management Limited in Nairobi.' },
  '/insights': { title: `Insights, coming soon | ${BASE}`, description: 'Practical guides on diaspora investing, insurance cover and mortgages are on the way from the Lulek Capital team.' },
  '/contact': { title: `Contact us | ${BASE}`, description: 'Contact Lulek Capital Management Limited at Kenya House Complex, Koinange Street, Nairobi to book a consultation.' },
}

/** React 19 hoists <title>, <meta> and <link> rendered anywhere into <head>. Render one per page. */
export function PageSeo({ title, description, path, noindex = false }: { title: string; description: string; path: string; noindex?: boolean }) {
  const url = `${SITE}${path}`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}

/** Static top-level pages. Detail pages (/services/:slug), /diaspora and the 404 render their own <PageSeo>. */
export default function RouteSeo() {
  const { pathname } = useLocation()
  const key = pathname.replace(/\/+$/, '') || '/'
  const p = pages[key]
  return p ? <PageSeo title={p.title} description={p.description} path={key} /> : null
}
