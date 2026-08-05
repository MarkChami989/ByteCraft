import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Payment.css'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const YEARS = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032]

function Payment({ users, currentUser, setOrders }) {
  const navigate = useNavigate()
  const location = useLocation()

  const [owner, setOwner] = useState('')
  const [cvv, setCvv] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expMonth, setExpMonth] = useState(MONTHS[0])
  const [expYear, setExpYear] = useState(YEARS[0])

  const orderType = location.state?.orderType ?? 'Dine In'
  const dishes = location.state?.dishes ?? []
  const user = users.find((u) => u.username === currentUser)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const items = dishes.length > 0
      ? dishes.slice(0, 3).map((dish) => ({ ingredient: dish.name, grams: null }))
      : [{ ingredient: 'Chef\'s Choice', grams: null }]

    // Save the card on file for this user - never sends the CVV, and only
    // the last 4 digits of the card number are persisted server-side.
    if (currentUser) {
      try {
        await fetch('http://localhost:5001/api/cards', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: currentUser, owner, cardNumber, expMonth, expYear }),
        })
      } catch {
        // don't block checkout if the card fails to save
      }
    }

    const orderPayload = {
      username: currentUser ?? 'guest',
      diet: user?.diet ?? 'Unspecified',
      orderType,
      kcal: Math.floor(600 + Math.random() * 300),
      items,
    }

    try {
      const response = await fetch('http://localhost:5001/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      })
      const savedOrder = await response.json()
      if (response.ok) {
        setOrders((prev) => [...prev, savedOrder])
      }
    } catch {
      // still let the user through even if the backend is unreachable
    }

    navigate('/user')
  }

  return (
    <section id="payment">
      <form className="payment-card" onSubmit={handleSubmit}>
        <h1 className="payment-title">Confirm Purchase</h1>

        <div className="payment-row">
          <label>
            Owner
            <input
              type="text"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              required
            />
          </label>
          <label className="payment-cvv">
            CVV
            <input
              type="text"
              maxLength={4}
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              required
            />
          </label>
        </div>

        <label>
          Card Number
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            required
          />
        </label>

        <div className="payment-row payment-row-end">
          <div className="payment-expiration">
            <span className="payment-label">Expiration Date</span>
            <div className="payment-expiration-selects">
              <select value={expMonth} onChange={(e) => setExpMonth(e.target.value)}>
                {MONTHS.map((month) => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
              <select value={expYear} onChange={(e) => setExpYear(e.target.value)}>
                {YEARS.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="payment-cards">
            <span className="card-badge card-visa">VISA</span>
            <span className="card-badge card-mastercard">MasterCard</span>
            <span className="card-badge card-amex">AMEX</span>
          </div>
        </div>

        <button type="submit" className="payment-button">
          Confirm
        </button>
      </form>
    </section>
  )
}

export default Payment
