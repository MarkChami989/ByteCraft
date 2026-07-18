import { useState } from 'react'
import './Profiling.css'

const HIGH_CALORIE_THRESHOLD = 1500

function Profiling({ orders, users, setUsers }) {
  const [promoCodes, setPromoCodes] = useState({})

  const toggleVip = (username) => {
    setUsers((prev) =>
      prev.map((user) => (user.username === username ? { ...user, vip: !user.vip } : user)),
    )
  }

  const generatePromoCode = (diet) => {
    const code = `${diet.replace(/\s+/g, '').toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`
    setPromoCodes((prev) => ({ ...prev, [diet]: code }))
  }

  const highCalorieOrders = orders.filter((order) => order.kcal > HIGH_CALORIE_THRESHOLD)
  const dietGroups = [...new Set(users.map((user) => user.diet))]

  return (
    <section id="profiling">
      <h1>Profiling</h1>

      <section className="profiling-block">
        <h2>User &amp; Diet Profiling</h2>
        <div className="panel-grid">
          <div className="panel">
            <h3>VIP / Diet Discounts</h3>
            <div className="diet-groups">
              {dietGroups.map((diet) => (
                <div className="diet-group" key={diet}>
                  <div>
                    <span className="diet-group-name">{diet}</span>
                    <span className="diet-group-count">
                      {users.filter((u) => u.diet === diet).length} users
                    </span>
                  </div>
                  <button type="button" onClick={() => generatePromoCode(diet)}>
                    Generate promo code
                  </button>
                  {promoCodes[diet] && <code className="promo-code">{promoCodes[diet]}</code>}
                </div>
              ))}
            </div>

            <table className="user-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Diet</th>
                  <th>VIP</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.username}>
                    <td>{user.firstName ? `${user.firstName} ${user.lastName}` : '—'}</td>
                    <td>{user.username}</td>
                    <td>{user.email || '—'}</td>
                    <td>{user.phone || '—'}</td>
                    <td>{user.diet}</td>
                    <td>
                      <input
                        type="checkbox"
                        checked={user.vip}
                        onChange={() => toggleVip(user.username)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel">
            <h3>Flag High-Calorie Orders</h3>
            <p className="panel-sub">Above {HIGH_CALORIE_THRESHOLD} kcal per plate</p>
            <div className="alert-list">
              {highCalorieOrders.length === 0 && (
                <p className="alert-empty">No high-calorie orders right now.</p>
              )}
              {highCalorieOrders.map((order) => (
                <div className="alert-item" key={order.id}>
                  <span className="alert-tag">High Calorie</span>
                  <span>Order #{order.id} — {order.user} — {order.kcal} kcal</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}

export default Profiling
