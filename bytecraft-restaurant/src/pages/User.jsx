import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories, dishes, heroDishes, handleImageError } from '../data/menu.js'
import './User.css'

const features = [
  'Gluten-free menu with vegetarian, vegan and protein-rich options',
  'A focus on locally-sourced ingredients',
  'Sustainable, eco-friendly kitchen',
]

const orderTypes = ['Dine In', 'Delivery']

function User() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [orderType, setOrderType] = useState(orderTypes[0])
  const navigate = useNavigate()

  const visibleDishes = dishes.filter((dish) => dish.category === activeCategory)

  const handlePayByVisa = () => {
    navigate('/payment', { state: { orderType, dishes: visibleDishes } })
  }

  return (
    <div id="user-page">
      <aside className="user-sidebar">
        <div className="sidebar-logo">B</div>
        <nav className="sidebar-nav">
          <a href="#menu">Menu</a>
          <a href="#mission">Mission</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="sidebar-social" aria-hidden="true" />
      </aside>

      <main className="user-main">
        <div className="user-topbar">
          <span className="status-pill">
            <span className="status-dot" />
            Open now
          </span>
          <div className="topbar-actions">
            <button type="button" className="btn-outline">
              Reserve a Table
            </button>
            <button type="button" className="btn-solid" onClick={() => navigate('/order-online')}>
              Order Online
            </button>
          </div>
        </div>

        <section className="user-hero">
          <div className="hero-copy">
            <h1>Energizing bowls crafted from quality ingredients</h1>
            <ul className="feature-list">
              {features.map((feature) => (
                <li key={feature}>
                  <span className="feature-icon" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            <span className="hero-shape circle" />
            <span className="hero-shape diamond" />
            <div className="bowl bowl-1">
              <img src={heroDishes[1].image} alt={heroDishes[1].name} onError={handleImageError} />
              <span className="bowl-price">${heroDishes[1].price}</span>
            </div>
            <div className="bowl bowl-2">
              <img src={heroDishes[0].image} alt={heroDishes[0].name} onError={handleImageError} />
              <span className="bowl-price">${heroDishes[0].price}</span>
            </div>
          </div>
        </section>

        <section id="menu" className="user-menu">
          <h2>Discover the Menu</h2>

          <div className="order-type-row">
            <div className="order-type-toggle">
              {orderTypes.map((type) => (
                <button
                  type="button"
                  key={type}
                  className={type === orderType ? 'order-type active' : 'order-type'}
                  onClick={() => setOrderType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
            <button type="button" className="btn-solid" onClick={handlePayByVisa}>
              Pay by Visa
            </button>
          </div>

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
            {visibleDishes.map((dish) => (
              <div className="dish-card" key={dish.name}>
                <div className="dish-image">
                  <img src={dish.image} alt={dish.name} loading="lazy" onError={handleImageError} />
                  <span className="dish-price">${dish.price}</span>
                </div>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default User
