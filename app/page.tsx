"use client"

import Link from "next/link"
import { Product } from "../context/AppContext"
import { useState, useEffect } from "react"

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  // ✅ FETCH REAL DUMMYJSON PRODUCTS
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=8&select=title,thumbnail,price,category,discountPercentage")
      .then(res => res.json())
      .then(data => {
        setFeaturedProducts(data.products)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100" style={{ 
        backgroundColor: '#FFF8DC' 
      }}>
        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />
      </div>
    )
  }

  return (
    <div className="min-vh-100" style={{ 
      backgroundColor: '#FFF8DC',
      backgroundImage: 'linear-gradient(135deg, #FFF8DC 0%, #FFF2CC 100%)'
    }}>
      {/* ✅ CENTERED HERO SECTION */}
      <section className="py-5" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-10 col-xl-8">
              <div className="hero-content shadow-lg p-5 rounded-5" style={{ 
                background: 'rgba(237, 208, 239, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.3)'
              }}>
                <div className="display-3 fw-bold mb-4" style={{ color: '#2c3e50' }}>
                  Welcome to <span className="text-primary">Shoppy</span>
                </div>
                <p className="lead fs-2 text-muted mb-5 px-4">
                  Premium products at unbeatable prices. Fast delivery across UAE. 
                  30-day returns & money-back guarantee.
                </p>
                <div className="d-flex flex-column flex-lg-row gap-3 justify-content-center">
                  <Link href="/products" className="btn btn-primary btn-lg px-6 py-3 fs-5 fw-bold rounded-pill shadow-lg">
                    🛍️ Shop Now
                  </Link>
                  <Link href="/products" className="btn btn-outline-primary btn-lg px-6 py-3 fs-5 fw-bold rounded-pill">
                    Featured Products
                  </Link>
                </div>
                {/* Trust Badges */}
                <div className="row mt-5 pt-4 justify-content-center">
                  <div className="col-md-4 text-center">
                    <div className="display-5 text-primary mb-2">🚚</div>
                    <h6 className="fw-bold fs-5">Free Shipping</h6>
                    <small className="text-muted">Orders over AED 200</small>
                  </div>
                  <div className="col-md-4 text-center">
                    <div className="display-5 text-success mb-2">🛡️</div>
                    <h6 className="fw-bold fs-5">Secure Payment</h6>
                    <small className="text-muted">SSL Encrypted</small>
                  </div>
                  <div className="col-md-4 text-center">
                    <div className="display-5 text-warning mb-2">⭐</div>
                    <h6 className="fw-bold fs-5">4.9 Rating</h6>
                    <small className="text-muted">10K+ Customers</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ REAL DUMMYJSON FEATURED PRODUCTS */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-4" style={{ color: '#2c3e50' }}>
              🔥 Featured Products
            </h2>
            <p className="lead fs-5 text-muted">
              Best sellers this week - Limited time deals!
            </p>
          </div>
          <div className="row g-4">
            {featuredProducts.map(product => (
              <div key={product.id} className="col-lg-3 col-md-6">
                <div className="card h-100 shadow-lg border-0 hover-lift" style={{ 
                  backgroundColor: '#E8F5E8',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}  
                >
                  <Link href={`/products/${product.id}`} className="text-decoration-none">
                    <img 
                      src={product.thumbnail} 
                      className="card-img-top" 
                      alt={product.title}
                      style={{ height: '250px', objectFit: 'cover' }}
                    />
                    <div className="card-body d-flex flex-column p-4">
                      <h6 className="card-title fw-bold mb-3 text-truncate" style={{ color: '#2c3e50' }}>
                        {product.title}
                      </h6>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="text-success fw-bold mb-0 fs-4">
                          ${product.price}
                        </h5>
                        {product.discountPercentage && (
                          <span className="badge bg-danger fs-6 px-3 py-2">
                            -{Math.round(product.discountPercentage)}%
                          </span>
                        )}
                      </div>
                      <small className="text-muted mb-3">{product.category}</small>
                      <div className="mt-auto">
                        <span className="btn btn-success w-100 rounded-pill fw-bold py-2">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/products" className="btn btn-primary btn-lg px-6 py-3 rounded-pill fw-bold shadow-lg fs-5">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      {/* ✅ CENTERED "Why Shoppy" Section - NO IMAGE */}
<section className="py-5">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-10 col-xl-8 text-center">
        <h2 className="display-5 fw-bold mb-5" style={{ color: '#2c3e50' }}>
          Why Thousands Shop with Shoppy?
        </h2>
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6 col-xl-3">
            <div className="d-flex flex-column align-items-center mb-5 p-4">
              <div className="display-4 text-primary mb-4">🚀</div>
              <h5 className="fw-bold mb-3 fs-3">Lightning Fast Delivery</h5>
              <p className="text-muted fs-6 mb-0 px-3">
                Same day delivery in Dubai & Sharjah
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-xl-3">
            <div className="d-flex flex-column align-items-center mb-5 p-4">
              <div className="display-4 text-success mb-4">💎</div>
              <h5 className="fw-bold mb-3 fs-3">Premium Quality</h5>
              <p className="text-muted fs-6 mb-0 px-3">
                100% authentic products guaranteed
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-xl-3">
            <div className="d-flex flex-column align-items-center mb-5 p-4">
              <div className="display-4 text-warning mb-4">🛡️</div>
              <h5 className="fw-bold mb-3 fs-3">Secure Checkout</h5>
              <p className="text-muted fs-6 mb-0 px-3">
                SSL protected • Multiple payment options
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-xl-3">
            <div className="d-flex flex-column align-items-center mb-5 p-4">
              <div className="display-4 text-info mb-4">📞</div>
              <h5 className="fw-bold mb-3 fs-3">24/7 Support</h5>
              <p className="text-muted fs-6 mb-0 px-3">
                Live chat • Phone • WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* NEWSLETTER + FOOTER - Same as before */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="display-5 fw-bold mb-4" style={{ color: '#2c3e50' }}>
                Get 10% OFF Your First Order
              </h2>
              <p className="lead fs-5 text-muted mb-4">
                Subscribe and get latest deals & exclusive offers
              </p>
              <div className="input-group input-group-lg shadow-lg rounded-pill overflow-hidden">
                <input 
                  type="email" 
                  className="form-control border-0 px-5 py-3 fs-5" 
                  placeholder="Enter your email address"
                />
                <button className="btn btn-primary px-6 py-3 fw-bold fs-5 rounded-0 rounded-end-pill">
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
     {/* ✅ ULTRA SIMPLE CENTERED FOOTER */}
<footer className="py-4 mt-5" style={{ 
  backgroundColor: '#FFF2CC',
  borderTop: '4px solid #8B5CF6'
}}>
  <div className="container">
    <div className="row justify-content-center text-center">
      {/* Logo + Tagline - CENTERED */}
      <div className="col-12 mb-4">
        <h4 className="fw-bold mb-2" style={{ color: '#2c3e50' }}>
          🛒 Shoppy
        </h4>
        <p className="text-muted mb-4" style={{ color: '#495057', fontSize: '1.1rem' }}>
          Dubai's favorite online store
        </p>
      </div>
      
      {/* Links - CENTERED */}
      <div className="col-12">
        <Link href="/" className="text-dark text-decoration-none me-4 px-3 py-2 fw-medium rounded-pill hover-shadow" style={{ color: '#2c3e50' }}>
          Home
        </Link>
        <Link href="/products" className="text-dark text-decoration-none me-4 px-3 py-2 fw-medium rounded-pill hover-shadow" style={{ color: '#2c3e50' }}>
          Products
        </Link>
        <Link href="/about" className="text-dark text-decoration-none me-4 px-3 py-2 fw-medium rounded-pill hover-shadow" style={{ color: '#2c3e50' }}>
          About
        </Link>
        <Link href="/contact" className="text-dark text-decoration-none px-3 py-2 fw-medium rounded-pill hover-shadow" style={{ color: '#2c3e50' }}>
          Contact
        </Link>
      </div>
    </div>
    
    <hr className="my-4" style={{ borderColor: 'rgba(44, 62, 80, 0.3)' }} />
    
    {/* Copyright - CENTERED */}
    <div className="text-center">
      <p className="text-muted mb-0" style={{ color: '#6c757d', fontSize: '0.95rem' }}>
        © 2026 Shoppy. All rights reserved.
      </p>
    </div>
  </div>
</footer>


    </div>
  )
}
