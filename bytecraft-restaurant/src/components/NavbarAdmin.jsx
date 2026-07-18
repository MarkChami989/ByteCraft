import { NavLink } from 'react-router-dom'
import './NavbarAdmin.css'

function NavbarAdmin() {
  return (
    <nav id="navbar-admin">
      <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
        admin
      </NavLink>
      <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
        Admin
      </NavLink>
      <NavLink to="/menu" className={({ isActive }) => (isActive ? 'active' : '')}>
        Menu
      </NavLink>
      <NavLink to="/live-order" className={({ isActive }) => (isActive ? 'active' : '')}>
        Live Order
      </NavLink>
      <NavLink to="/profiling" className={({ isActive }) => (isActive ? 'active' : '')}>
        Profiling
      </NavLink>
    </nav>
  )
}

export default NavbarAdmin
