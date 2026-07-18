import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import NavbarAdmin from './components/NavbarAdmin.jsx'
import Login from './pages/Login.jsx'
import User from './pages/User.jsx'
import Admin from './pages/Admin.jsx'
import './App.css'

function App() {
  const location = useLocation()

  return (
    <>
      {location.pathname === '/user' && <Navbar />}
      {location.pathname === '/admin' && <NavbarAdmin />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user" element={<User />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
