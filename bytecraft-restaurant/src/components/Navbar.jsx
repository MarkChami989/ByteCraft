import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav id="navbar">
      <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
        Login
      </NavLink>
      <NavLink to="/user" className={({ isActive }) => (isActive ? 'active' : '')}>
        User
      </NavLink>
    </nav>
  )
}

export default Navbar
