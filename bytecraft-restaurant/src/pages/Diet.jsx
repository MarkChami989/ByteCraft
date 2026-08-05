import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import './Diet.css'

const DIET_OPTIONS = ['Keto', 'High Protein', 'Vegan']

function Diet({ users, setUsers, currentUser }) {
  const navigate = useNavigate()
  const user = users.find((u) => u.username === currentUser)
  const hasDiet = Boolean(user?.diet) && user.diet !== 'Unspecified'
  const [selected, setSelected] = useState(user?.diet ?? '')
  const [editing, setEditing] = useState(!hasDiet)

  if (!currentUser || !user) {
    return <Navigate to="/login" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUsers((prev) =>
      prev.map((u) => (u.username === currentUser ? { ...u, diet: selected } : u)),
    )
    try {
      await fetch('http://localhost:5001/api/diet', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: currentUser, diet: selected }),
      })
    } catch {
      // keep the local update even if the backend is unreachable
    }
    navigate('/user')
  }

  const handleDelete = async () => {
    setUsers((prev) =>
      prev.map((u) => (u.username === currentUser ? { ...u, diet: 'Unspecified' } : u)),
    )
    setSelected('')
    setEditing(true)
    try {
      await fetch(`http://localhost:5001/api/diet/${currentUser}`, { method: 'DELETE' })
    } catch {
      // keep the local update even if the backend is unreachable
    }
  }

  if (!editing) {
    return (
      <section id="diet">
        <div className="diet-card">
          <h1 className="diet-title">Your Diet</h1>
          <p className="diet-current">
            Current diet: <strong>{user.diet}</strong>
          </p>
          <div className="diet-actions">
            <button type="button" className="diet-button" onClick={() => setEditing(true)}>
              Modify
            </button>
            <button type="button" className="diet-button diet-delete" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="diet">
      <form className="diet-card" onSubmit={handleSubmit}>
        <h1 className="diet-title">Your Diet</h1>
        <p className="diet-sub">Tell us your diet so we can tailor your menu.</p>

        <div className="diet-options">
          {DIET_OPTIONS.map((option) => (
            <button
              type="button"
              key={option}
              className={option === selected ? 'diet-option active' : 'diet-option'}
              onClick={() => setSelected(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <button type="submit" className="diet-button" disabled={!selected}>
          Save
        </button>
      </form>
    </section>
  )
}

export default Diet
