import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Seo from './components/Seo'
import Navbar from './components/Navbar'
import { Footer } from './components/Sections'
import { AboutPage, ApproachPage, ContactPage, Home, InsightsPage, SolutionsPage, TeamPage } from './pages/Pages'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <Seo />
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
