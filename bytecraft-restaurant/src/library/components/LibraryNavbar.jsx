import { NavLink } from 'react-router-dom'

function LibraryNavbar() {
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <NavLink className="navbar-brand" to="/library">
        📚 Library
      </NavLink>
      <div className="navbar-nav">
        <NavLink className={linkClass} to="/library" end>
          Home
        </NavLink>
        <NavLink className={linkClass} to="/library/members">
          Members
        </NavLink>
        <NavLink className={linkClass} to="/library/books">
          Books
        </NavLink>
      </div>
    </nav>
  )
}

export default LibraryNavbar
