function MemberList({ members, onEdit, onDelete }) {
  if (members.length === 0) {
    return <p className="text-muted">No members yet. Add one to get started.</p>
  }

  return (
    <table className="table table-striped table-hover align-middle">
      <thead>
        <tr>
          <th>#</th>
          <th>Full Name</th>
          <th>Phone</th>
          <th>Membership Date</th>
          <th className="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {members.map((member) => (
          <tr key={member.MemberID}>
            <td>{member.MemberID}</td>
            <td>{member.FullName}</td>
            <td>{member.Phone}</td>
            <td>{member.MembershipDate?.slice(0, 10)}</td>
            <td className="text-end">
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(member)}>
                Edit
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(member.MemberID)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default MemberList
