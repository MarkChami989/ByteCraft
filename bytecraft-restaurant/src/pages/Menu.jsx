import './Menu.css'

function Menu({ ingredients, setIngredients }) {
  const updateIngredient = (name, field, value) => {
    setIngredients((prev) =>
      prev.map((ing) => (ing.name === name ? { ...ing, [field]: value } : ing)),
    )
  }

  return (
    <section id="menu">
      <h1>Menu</h1>

      <section className="menu-block">
        <h2>Dynamic Menu &amp; Ingredient Management</h2>
        <div className="ingredient-grid">
          {ingredients.map((ing) => (
            <div className="ingredient-card" key={ing.name}>
              <div className="ingredient-header">
                <h3>{ing.name}</h3>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={ing.available}
                    onChange={() => updateIngredient(ing.name, 'available', !ing.available)}
                  />
                  <span className="switch-track" />
                  <span className={ing.available ? 'switch-text ok' : 'switch-text out'}>
                    {ing.available ? 'In Stock' : 'Out of Stock'}
                  </span>
                </label>
              </div>

              <p className="field-label">Guardrail (grams per plate)</p>
              <div className="guardrail">
                <label>
                  Min
                  <input
                    type="number"
                    min="0"
                    max={ing.maxGrams}
                    value={ing.minGrams}
                    onChange={(e) => updateIngredient(ing.name, 'minGrams', Number(e.target.value))}
                  />
                </label>
                <label>
                  Max
                  <input
                    type="number"
                    min={ing.minGrams}
                    max="2000"
                    value={ing.maxGrams}
                    onChange={(e) => updateIngredient(ing.name, 'maxGrams', Number(e.target.value))}
                  />
                </label>
              </div>

              <label className="price-input">
                Live price per gram ($)
                <input
                  type="number"
                  step="0.001"
                  min="0"
                  value={ing.costPerGram}
                  onChange={(e) => updateIngredient(ing.name, 'costPerGram', Number(e.target.value))}
                />
              </label>
            </div>
          ))}
        </div>
      </section>
    </section>
  )
}

export default Menu
