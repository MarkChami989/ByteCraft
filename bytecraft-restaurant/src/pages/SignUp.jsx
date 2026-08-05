import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './SignUp.css'

function SignUp() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const response = await fetch('http://localhost:5001/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, username, password, email, phone }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.error ?? 'Could not create account')
        return
      }

      navigate('/login')
    } catch {
      setError('Could not reach the server. Is the backend running?')
    }
  }

  return (
    <section id="signup">
      <form className="signup-card" onSubmit={handleSubmit}>
        <h1 className="signup-logo">ByteCraft</h1>

        <div className="signup-row">
          <input
            type="text"
            className="signup-input"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <input
            type="text"
            className="signup-input"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <input
          type="text"
          className="signup-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          className="signup-input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="email"
          className="signup-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="tel"
          className="signup-input"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        {error && <p className="signup-error">{error}</p>}

        <button type="submit" className="signup-button">
          Sign up
        </button>
        <Link to="/login" className="signup-login">
          Already have an account? Log in
        </Link>
      </form>
    </section>
  )
}

export default SignUp
