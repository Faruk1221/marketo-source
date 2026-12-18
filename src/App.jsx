
import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Automatic Cup Sealing Machine', category: 'Machinery', price: 14500, icon: '🥤', seller: 'Machinery Shop' },
  { id: 2, name: 'Premium Cotton T-Shirt', category: 'Fashion', price: 650, icon: '👕', seller: 'Fashion House' },
  { id: 3, name: 'Wireless Bluetooth Headphone', category: 'Electronics', price: 1250, icon: '🎧', seller: 'Tech Store' },
  { id: 4, name: 'Modern Kitchen Blender', category: 'Home & Kitchen', price: 2200, icon: '🍹', seller: 'Home Store' },
  { id: 5, name: 'Smart Wrist Watch', category: 'Electronics', price: 1800, icon: '⌚', seller: 'Tech Store' },
  { id: 6, name: 'Food Packaging Machine', category: 'Machinery', price: 18500, icon: '📦', seller: 'Machinery Shop' },
]

const categories = [
  { name: 'All Products', icon: '🛍️' },
  { name: 'Machinery', icon: '⚙️' },
  { name: 'Electronics', icon: '📱' },
  { name: 'Fashion', icon: '👕' },
  { name: 'Home & Kitchen', icon: '🏠' },
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Products')
  const [cart, setCart] = useState(0)

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All Products' || product.category === category

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="marketplace">
      <div className="topbar">
        Welcome to MARKETO — Your World, Your Marketplace
      </div>

      <header className="header">
        <a className="brand" href="#">
          MARKET<span>O</span>
          <small>Your World, Your Marketplace</small>
        </a>

        <div className="search-box">
          <input
            type="search"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button aria-label="Search">🔍</button>
        </div>

        <div className="header-actions">
          <button
            className="cart-button"
            onClick={() => alert(`Your cart has ${cart} item(s).`)}
          >
            🛒 Cart ({cart})
          </button>

          <button
            className="login-button"
            onClick={() => alert('Seller login will be added soon!')}
          >
            Seller Login
          </button>
        </div>
      </header>

      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#products">Products</a>
        <a href="#sell">Become a Seller</a>
        <a href="#footer">About Us</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">WELCOME TO MARKETO</span>

            <h1>
              Discover Products.
              <br />
              <span>Shop Smarter.</span>
            </h1>

            <p>
              Explore a world of products from trusted sellers,
              all in one marketplace.
            </p>

            <a className="hero-button" href="#products">
              Explore Products →
            </a>
          </div>

          <div className="hero-art" aria-label="Shopping illustration">
            <div className="hero-circle">🛍️</div>
            <span className="float-item item-one">📦</span>
            <span className="float-item item-two">🎧</span>
            <span className="float-item item-three">⌚</span>
          </div>
        </section>

        <section className="category-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE</span>
              <h2>Shop by Category</h2>
            </div>
          </div>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item.name}
                className={`category-card ${
                  category === item.name ? 'active' : ''
                }`}
                onClick={() => setCategory(item.name)}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR COLLECTION</span>
              <h2>Featured Products</h2>
            </div>

            <span className="product-count">
              {filteredProducts.length} products
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">{product.icon}</div>

                  <div className="product-info">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="seller-name">
                      Seller: {product.seller}
                    </p>

                    <div className="product-bottom">
                      <strong>
                        ৳{product.price.toLocaleString('en-BD')}
                      </strong>

                      <button
                        onClick={() =>
                          setCart((current) => current + 1)
                        }
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="no-products">
              No products found. Try another search.
            </p>
          )}
        </section>

        <section className="seller-banner" id="sell">
          <div>
            <span className="eyebrow">GROW WITH US</span>
            <h2>Want to sell on MARKETO?</h2>
            <p>
              Bring your products to more customers through our marketplace.
            </p>
          </div>

          <button
            onClick={() =>
              alert('Seller registration will be available soon!')
            }
          >
            Become a Seller →
          </button>
        </section>
      </main>

      <footer id="footer">
        <div className="footer-brand">
          MARKETO<span>.</span>
        </div>

        <p>Your World, Your Marketplace.</p>

        <small>© 2026 MARKETO. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App
