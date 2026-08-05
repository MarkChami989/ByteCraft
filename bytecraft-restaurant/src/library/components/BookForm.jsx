import { useState } from 'react'

const emptyForm = { Title: '', Author: '', BorrowDate: '', MemberID: '' }

// Rendered with a `key` tied to the book being edited (see Books.jsx), so a new
// instance mounts - with fresh initial state - whenever the target book changes.
function toFormState(book) {
  return book
    ? {
        Title: book.Title,
        Author: book.Author,
        BorrowDate: book.BorrowDate?.slice(0, 10) ?? '',
        MemberID: String(book.MemberID ?? ''),
      }
    : emptyForm
}

function BookForm({ book, members, onSave, onCancel }) {
  const [form, setForm] = useState(() => toFormState(book))
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.Title.trim()) nextErrors.Title = 'Title is required'
    if (!form.Author.trim()) nextErrors.Author = 'Author is required'
    if (!form.BorrowDate) nextErrors.BorrowDate = 'Borrow date is required'
    if (!form.MemberID) nextErrors.MemberID = 'Member selection is required'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave({ ...form, MemberID: Number(form.MemberID) })
  }

  return (
    <form className="card card-body mb-4" onSubmit={handleSubmit} noValidate>
      <h5 className="mb-3">{book ? 'Edit Book' : 'Add Book'}</h5>

      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          type="text"
          name="Title"
          className={`form-control${errors.Title ? ' is-invalid' : ''}`}
          value={form.Title}
          onChange={handleChange}
        />
        {errors.Title && <div className="invalid-feedback">{errors.Title}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Author</label>
        <input
          type="text"
          name="Author"
          className={`form-control${errors.Author ? ' is-invalid' : ''}`}
          value={form.Author}
          onChange={handleChange}
        />
        {errors.Author && <div className="invalid-feedback">{errors.Author}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Borrow Date</label>
        <input
          type="date"
          name="BorrowDate"
          className={`form-control${errors.BorrowDate ? ' is-invalid' : ''}`}
          value={form.BorrowDate}
          onChange={handleChange}
        />
        {errors.BorrowDate && <div className="invalid-feedback">{errors.BorrowDate}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Member</label>
        <select
          name="MemberID"
          className={`form-select${errors.MemberID ? ' is-invalid' : ''}`}
          value={form.MemberID}
          onChange={handleChange}
        >
          <option value="">Select a member...</option>
          {members.map((member) => (
            <option key={member.MemberID} value={member.MemberID}>
              {member.FullName}
            </option>
          ))}
        </select>
        {errors.MemberID && <div className="invalid-feedback">{errors.MemberID}</div>}
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {book ? 'Save Changes' : 'Add Book'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default BookForm
