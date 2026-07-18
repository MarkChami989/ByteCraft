import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

function Login({ users, setCurrentUser }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (username === 'admin' && password === 'admin1234') {
      navigate('/admin')
      return
    }

    const matchedUser = users.find(
      (user) => user.username === username && user.password === password,
    )
    if (matchedUser) {
      setCurrentUser(matchedUser.username)
      navigate('/user')
      return
    }

    setError('Invalid username or password')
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
