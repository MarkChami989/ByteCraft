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
    </nav>
  )
}

export default NavbarAdmin
