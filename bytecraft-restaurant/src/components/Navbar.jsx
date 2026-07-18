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
      <NavLink to="/diet" className={({ isActive }) => (isActive ? 'active' : '')}>
        Diet
      </NavLink>
      <NavLink to="/order-online" className={({ isActive }) => (isActive ? 'active' : '')}>
        Order Online
      </NavLink>
      <NavLink to="/payment" className={({ isActive }) => (isActive ? 'active' : '')}>
        Pay by Visa
      </NavLink>
    </nav>
  )
}

export default Navbar
