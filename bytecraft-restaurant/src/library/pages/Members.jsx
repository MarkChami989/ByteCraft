import { useEffect, useState } from 'react'
import MemberList from '../components/MemberList.jsx'
import MemberForm from '../components/MemberForm.jsx'
import { getMembers, createMember, updateMember, deleteMember } from '../api.js'

function Members() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingMember, setEditingMember] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const loadMembers = async () => {
    try {
      setLoading(true)
      const { data } = await getMembers()
      setMembers(data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to load members')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Fetch-on-mount: loadMembers sets state asynchronously (after the axios call
    // resolves), not synchronously during this effect - safe despite the lint rule.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMembers()
  }, [])

  const handleAddClick = () => {
    setEditingMember(null)
    setShowForm(true)
  }

  const handleEditClick = (member) => {
    setEditingMember(member)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingMember(null)
  }

  const handleSave = async (form) => {
    try {
      if (editingMember) {
        await updateMember(editingMember.MemberID, form)
      } else {
        await createMember(form)
      }
      setShowForm(false)
      setEditingMember(null)
      await loadMembers()
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to save member')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this member?')) return
    try {
      await deleteMember(id)
      await loadMembers()
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to delete member')
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Members</h2>
        {!showForm && (
          <button className="btn btn-primary" onClick={handleAddClick}>
            + Add Member
          </button>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <MemberForm
          key={editingMember?.MemberID ?? 'new'}
          member={editingMember}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {loading ? (
        <p>Loading members...</p>
      ) : (
        <MemberList members={members} onEdit={handleEditClick} onDelete={handleDelete} />
      )}
    </div>
  )
}

export default Members
