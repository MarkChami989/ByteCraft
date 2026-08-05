import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container py-5">
      <h1 className="mb-3">📚 Library Book Borrowing Management System</h1>
      <p className="text-muted mb-4">
        Manage members and the books they've borrowed. Full CRUD, backed by MySQL.
      </p>
      <div className="d-flex gap-2">
        <Link to="/library/members" className="btn btn-primary">
          Manage Members
        </Link>
        <Link to="/library/books" className="btn btn-outline-primary">
          Manage Books
        </Link>
      </div>
    </div>
  )
}

export default Home
