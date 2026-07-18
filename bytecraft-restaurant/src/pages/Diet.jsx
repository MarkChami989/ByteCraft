import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import './Diet.css'

const DIET_OPTIONS = ['Keto', 'High Protein', 'Vegan']

function Diet({ users, setUsers, currentUser }) {
  const navigate = useNavigate()
  const user = users.find((u) => u.username === currentUser)
  const [selected, setSelected] = useState(user?.diet ?? '')

  if (!currentUser || !user) {
    return <Navigate to="/login" replace />
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setUsers((prev) =>
      prev.map((u) => (u.username === currentUser ? { ...u, diet: selected } : u)),
    )
    navigate('/user')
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
