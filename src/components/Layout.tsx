import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import RouteSeo from './Seo'
import { Footer } from './Footer'
import WhatsAppButton from './WhatsAppButton'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/** Shared shell: navbar, per-route SEO, page outlet (lazy pages suspend here) and footer. */
export default function Layout() {
  return (
    <>
      <RouteSeo />
      <ScrollToTop />
      <Navbar />
      <main className="min-h-[60vh]">
        <Suspense fallback={<div className="min-h-screen bg-ink" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
