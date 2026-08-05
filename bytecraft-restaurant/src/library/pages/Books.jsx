import { useEffect, useState } from 'react'
import BookList from '../components/BookList.jsx'
import BookForm from '../components/BookForm.jsx'
import { getBooks, getMembers, createBook, updateBook, deleteBook } from '../api.js'

function Books() {
  const [books, setBooks] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingBook, setEditingBook] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const loadData = async () => {
    try {
      setLoading(true)
      const [booksRes, membersRes] = await Promise.all([getBooks(), getMembers()])
      setBooks(booksRes.data)
      setMembers(membersRes.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to load books')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Fetch-on-mount: loadData sets state asynchronously (after the axios calls
    // resolve), not synchronously during this effect - safe despite the lint rule.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData()
  }, [])

  const handleAddClick = () => {
    setEditingBook(null)
    setShowForm(true)
  }

  const handleEditClick = (book) => {
    setEditingBook(book)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingBook(null)
  }

  const handleSave = async (form) => {
    try {
      if (editingBook) {
        await updateBook(editingBook.BookID, form)
      } else {
        await createBook(form)
      }
      setShowForm(false)
      setEditingBook(null)
      await loadData()
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to save book')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return
    try {
      await deleteBook(id)
      await loadData()
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to delete book')
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Books</h2>
        {!showForm && (
          <button
            className="btn btn-primary"
            onClick={handleAddClick}
            disabled={members.length === 0}
            title={members.length === 0 ? 'Add a member first' : undefined}
          >
            + Add Book
          </button>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {members.length === 0 && !loading && (
        <div className="alert alert-warning">Add at least one member before adding books.</div>
      )}

      {showForm && (
        <BookForm
          key={editingBook?.BookID ?? 'new'}
          book={editingBook}
          members={members}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {loading ? (
        <p>Loading books...</p>
      ) : (
        <BookList books={books} onEdit={handleEditClick} onDelete={handleDelete} />
      )}
    </div>
  )
}

export default Books
