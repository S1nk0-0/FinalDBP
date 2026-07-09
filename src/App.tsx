import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'
import Dashboard from './pages/Dashboard.tsx'
import NewCourse from './pages/NewCourse.tsx'
import CourseDetails from './pages/CourseDetails.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/courses/new" element={<NewCourse />} />
      <Route path="/courses/:id" element={<CourseDetails />} />
    </Routes>
  )
}

export default App
