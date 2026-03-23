import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TopBanner from './components/TopBanner'
import Nav from './components/Nav'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Generate from './pages/Generate'
import Tutor from './pages/Tutor'
import Monitor from './pages/Monitor'
import Community from './pages/Community'

export default function App() {
  return (
    <BrowserRouter>
      <TopBanner />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/tutor" element={<Tutor />} />
        <Route path="/monitor" element={<Monitor />} />
        <Route path="/community" element={<Community />} />
      </Routes>
    </BrowserRouter>
  )
}
