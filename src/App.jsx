import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <nav className="navbar">
        <div className="logo">
          ShopEase
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Shop</li>
          <li>Categories</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>
      <section id="center">
       <div className="hero">
  <div className="hero-content">
    <h1>Discover Your Style</h1>

    <p>
      Shop the latest fashion trends, premium accessories,
      and exclusive deals crafted just for you.
    </p>

    <div className="hero-buttons">
      <button className="shop-btn">Shop Now</button>
      <button className="explore-btn">Explore</button>
    </div>
  </div>

  <div className="hero-image">
    <img
      src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
      alt="Fashion"
    />
  </div>
</div>
       
      </section>

   {/* CATEGORIES SECTION */}
<div className="section">
  <h2>Featured Categories</h2>

  <div className="categories">
    <div className="card">👕 Clothing</div>
    <div className="card">👟 Shoes</div>
    <div className="card">👜 Bags</div>
    <div className="card">⌚ Accessories</div>
  </div>
</div>

{/* PRODUCTS SECTION */}
<div className="section">
  <h2>Trending Products</h2>

  <div className="products">
    <div className="product-card">
      <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30" />
      <h3>Street Hoodie</h3>
      <p>R499.99</p>
    </div>

    <div className="product-card">
      <img src="https://images.unsplash.com/photo-1520975958225-1a6a0d2c2b7c" />
      <h3>Running Shoes</h3>
      <p>R899.99</p>
    </div>

    <div className="product-card">
      <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f" />
      <h3>Smart Watch</h3>
      <p>R1299.99</p>
    </div>
  </div>
</div>

{/* FOOTER */}
<footer className="footer">
  <p>© 2026 ShopEase. All rights reserved.</p>
</footer>
    </>
  )
}

export default App
