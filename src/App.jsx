import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'

// Pages
import Home from './pages/Home'
import Courses from './pages/Courses'
import Enrollment from './pages/Enrollment'
import Contact from './pages/Contact'
import Seminar from './pages/Seminar'
import Instructors from './pages/Instructors'
import JoinInstructor from './pages/JoinInstructor'
import About from './pages/About'
import MissionVision from './pages/MissionVision'
import Strategy from './pages/Strategy'
import Success from './pages/Success'
import Gallery from './pages/Gallery'
import VideoGallery from './pages/VideoGallery'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <HelmetProvider>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div style={{ display: loading ? 'none' : 'block' }}>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col font-['Hind_Siliguri']">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/about" element={<About />} />
                <Route path="/mission-vision" element={<MissionVision />} />
                <Route path="/strategy" element={<Strategy />} />
                <Route path="/success" element={<Success />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/video-gallery" element={<VideoGallery />} />
                <Route path="/enroll" element={<Enrollment />} />
                <Route path="/seminar" element={<Seminar />} />
                <Route path="/instructors" element={<Instructors />} />
                <Route path="/join-instructor" element={<JoinInstructor />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </div>
    </HelmetProvider>
  )
}

export default App