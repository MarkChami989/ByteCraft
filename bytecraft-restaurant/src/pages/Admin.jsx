import './Admin.css'

const DIET_COLORS = {
  Keto: 'var(--diet-keto)',
  'High Protein': 'var(--diet-high-protein)',
  Vegan: 'var(--diet-vegan)',
}

const SELL_PRICE_PER_PLATE = 12.99

function Admin({ ingredients, orders }) {
  const totalOrders = orders.length

  const dietCounts = orders.reduce((acc, order) => {
    acc[order.diet] = (acc[order.diet] || 0) + 1
    return acc
  }, {})

  const macroTrends = Object.entries(dietCounts).map(([diet, count]) => ({
    diet,
    pct: Math.round((count / totalOrders) * 100),
  }))

  const wasteByIngredient = ingredients.map((ing) => {
    const grams = orders.reduce((sum, order) => {
      const used = order.items.find((item) => item.ingredient === ing.name)
      return sum + (used ? used.grams : 0)
    }, 0)
    return { name: ing.name, kg: grams / 1000 }
  })

  const orderCost = (order) =>
    order.items.reduce((sum, item) => {
      const ing = ingredients.find((i) => i.name === item.ingredient)
      return sum + (ing ? ing.costPerGram * item.grams : 0)
    }, 0)

  const totalCost = orders.reduce((sum, order) => sum + orderCost(order), 0)
  const totalRevenue = totalOrders * SELL_PRICE_PER_PLATE
  const totalProfit = totalRevenue - totalCost

  return (
    <section id="admin">
      <h1>Admin</h1>

      <section className="admin-block">
        <h2>Analytics &amp; Business Intelligence</h2>
        <div className="panel-grid">
          <div className="panel">
            <h3>Macro Trends Tracker</h3>
            <div className="bar-chart">
              {macroTrends.map((trend) => (
                <div className="bar-row" key={trend.diet}>
                  <span className="bar-label">{trend.diet}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${trend.pct}%`, background: DIET_COLORS[trend.diet] }}
                    />
                  </div>
                  <span className="bar-value">{trend.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>Ingredient Waste Control</h3>
            <p className="panel-sub">Ordered this week</p>
            <div className="stat-grid">
              {wasteByIngredient.map((w) => (
                <div className="stat-tile" key={w.name}>
                  <span className="stat-label">{w.name}</span>
                  <span className="stat-value">{w.kg.toFixed(2)} kg</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>Live Revenue Calculator</h3>
            <p className="panel-sub">${SELL_PRICE_PER_PLATE.toFixed(2)} per plate</p>
            <div className="stat-grid">
              <div className="stat-tile">
                <span className="stat-label">Orders</span>
                <span className="stat-value">{totalOrders}</span>
              </div>
              <div className="stat-tile">
                <span className="stat-label">Revenue</span>
                <span className="stat-value">${totalRevenue.toFixed(2)}</span>
              </div>
              <div className="stat-tile">
                <span className="stat-label">Ingredient cost</span>
                <span className="stat-value">${totalCost.toFixed(2)}</span>
              </div>
              <div className="stat-tile">
                <span className="stat-label">Profit</span>
                <span className="stat-value">${totalProfit.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}

export default Admin
