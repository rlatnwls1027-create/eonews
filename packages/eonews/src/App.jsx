import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import BottomTimeline from './components/BottomTimeline'
import Home from './pages/Home'
import Article from './pages/Article'
import Quiz from './pages/Quiz'
import Teacher from './pages/Teacher'
import Student from './pages/Student'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/article/:id" element={<Article />} />
        <Route path="/quiz/:id" element={<Quiz />} />
        <Route path="/teacher" element={<Teacher />} />
        <Route path="/student" element={<Student />} />
      </Routes>
      <BottomTimeline />
    </BrowserRouter>
  )
}
