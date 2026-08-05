import './LiveOrder.css'

const STATUS_FLOW = ['Preparing', 'Out for Delivery', 'Delivered']

const STATUS_COLORS = {
  Preparing: 'var(--status-warning)',
  'Out for Delivery': 'var(--status-info)',
  Delivered: 'var(--status-good)',
}

function LiveOrder({ orders, setOrders }) {
  const advanceStatus = async (id) => {
    const order = orders.find((o) => o.id === id)
    const nextIndex = STATUS_FLOW.indexOf(order.status) + 1
    if (nextIndex >= STATUS_FLOW.length) return
    const nextStatus = STATUS_FLOW[nextIndex]

    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: nextStatus } : o)))

    try {
      await fetch(`http://localhost:5001/api/orders/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      })
    } catch {
      // keep the local update even if the backend is unreachable
    }
  }

  return (
    <section id="live-order">
      <h1>Live Order</h1>

      <section className="live-order-block">
        <h2>Kitchen Live Order Queue</h2>
        <div className="order-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <span className="order-id">Order #{order.id}</span>
                <span
                  className="status-badge"
                  style={{ background: STATUS_COLORS[order.status] }}
                >
                  {order.status}
                </span>
              </div>
              <p className="order-user">
                {order.user} · {order.diet}
                {order.orderType && ` · ${order.orderType}`}
              </p>
              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={item.ingredient}>
                    {item.grams != null ? `${item.grams}g ${item.ingredient}` : item.ingredient}
                  </li>
                ))}
              </ul>
              <p className="order-kcal">{order.kcal} kcal</p>
              <button
                type="button"
                className="status-button"
                disabled={order.status === 'Delivered'}
                onClick={() => advanceStatus(order.id)}
              >
                {order.status === 'Delivered'
                  ? 'Completed'
                  : `Move to ${STATUS_FLOW[STATUS_FLOW.indexOf(order.status) + 1]}`}
              </button>
            </div>
          ))}
        </div>
      </section>
    </section>
  )
}

export default LiveOrder
