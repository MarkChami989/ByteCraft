import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories, dishes, handleImageError } from '../data/menu.js'
import './OrderOnline.css'

function OrderOnline() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [selected, setSelected] = useState([])
  const navigate = useNavigate()

  const visibleDishes = dishes.filter((dish) => dish.category === activeCategory)
  const total = selected.reduce((sum, dish) => sum + Number(dish.price), 0)

  const toggleSelect = (dish) => {
    setSelected((prev) =>
      prev.some((d) => d.name === dish.name)
        ? prev.filter((d) => d.name !== dish.name)
        : [...prev, dish],
    )
  }

  const handleCheckout = () => {
    navigate('/payment', { state: { orderType: 'Delivery', dishes: selected } })
  }

  return (
    <section id="order-online">
      <h1>Order Online</h1>
      <p className="order-online-sub">Select the items you'd like, then pay by Visa.</p>

      <div className="menu-tabs">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={category === activeCategory ? 'tab active' : 'tab'}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="dish-grid">
        {visibleDishes.map((dish) => {
          const isSelected = selected.some((d) => d.name === dish.name)
          return (
            <div className={isSelected ? 'dish-card selected' : 'dish-card'} key={dish.name}>
              <div className="dish-image">
                <img src={dish.image} alt={dish.name} loading="lazy" onError={handleImageError} />
                <span className="dish-price">${dish.price}</span>
              </div>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
              <button
                type="button"
                className={isSelected ? 'select-button active' : 'select-button'}
                onClick={() => toggleSelect(dish)}
              >
                {isSelected ? 'Selected' : 'Add to Order'}
              </button>
            </div>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className="order-summary">
          <span className="order-summary-count">
            {selected.length} item{selected.length > 1 ? 's' : ''} selected · ${total.toFixed(2)}
          </span>
          <button type="button" className="checkout-button" onClick={handleCheckout}>
            Pay by Visa
          </button>
        </div>
      )}
    </section>
  )
}

export default OrderOnline
