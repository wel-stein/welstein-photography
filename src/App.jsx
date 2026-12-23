import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import ServicesPage from './pages/ServicesPage'
import WeddingStoryPage from './pages/WeddingStoryPage'

// A new page starts at the top with focus on its heading. Back and forward keep the browser's own scroll position.
function PageChange() {
  const { pathname } = useLocation()
  const type = useNavigationType()
  const lastPath = useRef(pathname)
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    if (type !== 'POP') window.scrollTo(0, 0)
    document.querySelector('h1')?.focus({ preventScroll: true })
  }, [pathname, type])
  return null
}

export default function App() {
  return (
    <>
      <PageChange />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery/:id" element={<WeddingStoryPage />} />
      </Routes>
    </>
  )
}
