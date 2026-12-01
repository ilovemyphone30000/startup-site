import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Fan from './pages/Fan'
import Agent from './pages/Agent'
import Partner from './pages/Partner'
import { Page } from './components/Layout'

// The home page is the static index.html next to app.html. The old #/ route sends people there.
const BASE = import.meta.env.BASE_URL
function GoHome() {
  useEffect(() => { window.location.replace(BASE) }, [])
  return null
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

const NotFound = () => (
  <Page hero={<p className="m-0">Nothing here. <a href={BASE} className="underline">Back to the start</a>.</p>} art={48}>
    <div className="px-4 py-10 md:px-6">404</div>
  </Page>
)

// HashRouter so deep links work on GitHub Pages without server rewrites.
export default function App() {
  return (
    <HashRouter>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<GoHome />} />
        <Route path="/fan" element={<Fan />} />
        <Route path="/agent" element={<Agent />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  )
}
