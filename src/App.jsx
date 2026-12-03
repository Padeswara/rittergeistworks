import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AnimeEffects from './components/AnimeEffects'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import RulerScrollbar from './components/RulerScrollbar'
import SmoothScroll from './components/SmoothScroll'
import WelcomeLoader from './components/WelcomeLoader'
import LandingPage from './pages/LandingPage'

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <div className="flex min-h-screen w-full flex-col bg-graphite-900 text-crimson-900">
          <WelcomeLoader />
          <CustomCursor />
          <AnimeEffects />
          <Navbar />
          <RulerScrollbar />
          <main className="mx-auto w-full flex-1 md:max-w-[1280px] md:border-x md:border-crimson-900/25">
            <Suspense
              fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-crimson-900/25 border-t-crimson-900" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </BrowserRouter>
  )
}

export default App
