function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="text-muted">No books yet. Add one to get started.</p>
  }

  return (
    <table className="table table-striped table-hover align-middle">
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Author</th>
          <th>Borrow Date</th>
          <th>Borrowed By</th>
          <th className="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.BookID}>
            <td>{book.BookID}</td>
            <td>{book.Title}</td>
            <td>{book.Author}</td>
            <td>{book.BorrowDate?.slice(0, 10)}</td>
            <td>{book.FullName}</td>
            <td className="text-end">
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(book)}>
                Edit
              </button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(book.BookID)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default BookList
