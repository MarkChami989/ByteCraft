import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

function Login({ setCurrentUser, setIsAdmin, setUsers }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const response = await fetch('http://localhost:5001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.error ?? 'Invalid username or password')
        return
      }

      if (data.role === 'admin') {
        setIsAdmin(true)
        setCurrentUser(null)
        navigate('/admin')
        return
      }

      setIsAdmin(false)
      setCurrentUser(data.username)
      setUsers((prev) => {
        const exists = prev.some((u) => u.username === data.username)
        const entry = { username: data.username, diet: data.diet, vip: data.vip }
        return exists
          ? prev.map((u) => (u.username === data.username ? { ...u, ...entry } : u))
          : [...prev, entry]
      })
      navigate('/user')
    } catch {
      setError('Could not reach the server. Is the backend running?')
    }
  }

  return (
    <section id="login">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-logo">ByteCraft</h1>
        <input
          type="text"
          className="login-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="login-input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="login-error">{error}</p>}
        <button type="submit" className="login-button">
          Log in
        </button>
        <Link to="/signup" className="login-signup">
          Sign up
        </Link>
      </form>
    </section>
  )
}

export default Login
