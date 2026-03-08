"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Product, useAppContext } from "../../../context/AppContext"
import Link from "next/link"

export default function ProductDetail() {
  const params = useParams()
  const { addToCart, cart } = useAppContext()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const id = params?.id as string
    if (id) {
      fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(data => {
          setProduct(data)
          setLoading(false)
        })
        .catch(() => setLoading(false))
    }
  }, [params?.id])

  const handleAddToCart = () => {
    if (product) {
      const productWithQty = { ...product, qty: quantity }
      addToCart(productWithQty)
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    }
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }} />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container py-5 min-vh-100 bg-light">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h2 className="display-4 fw-bold text-muted mb-4">Product Not Found</h2>
            <Link href="/products" className="btn btn-primary btn-lg">
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const itemTotal = product.price * quantity

  return (
    <div className="py-5 min-vh-100" style={{ 
      backgroundColor: '#FFF8DC',  // Light yellow
      backgroundImage: 'linear-gradient(135deg, #FFF8DC 0%, #FFF2CC 100%)'
    }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb bg-white p-3 rounded-3 shadow-sm">
            <li className="breadcrumb-item">
              <Link href="/products" className="text-decoration-none">Products</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="row g-5">
          {/* Product Images */}
          <div className="col-lg-6">
            <div className="position-sticky" style={{ top: '100px' }}>
              <img
                src={product.thumbnail}
                className="img-fluid rounded-5 shadow-lg w-100 mb-3"
                alt={product.title}
                style={{ 
                  height: "500px", 
                  objectFit: "cover",
                  border: '5px solid white'
                }}
              />
              {/* Thumbnail Gallery */}
              <div className="row g-2">
                {[product.thumbnail, product.thumbnail, product.thumbnail].map((img, idx) => (
                  <div key={idx} className="col-4">
                    <img
                      src={img}
                      className="img-fluid rounded-3 shadow-sm cursor-pointer"
                      alt="thumbnail"
                      style={{ height: '80px', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-xl h-100" style={{ 
              backgroundColor: '#E8F5E8',  // Pale green
              borderColor: '#A8D5A8'
            }}>
              <div className="card-body p-5">
                <div className="mb-4">
                  <span className="badge bg-success fs-6 px-3 py-2 mb-2">
                    In Stock ({product.stock || 0} available)
                  </span>
                </div>

                <h1 className="display-4 fw-bold mb-4" style={{ color: '#2c3e50' }}>
                  {product.title}
                </h1>

                {product.rating && (
                  <div className="mb-4">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-star-fill text-warning me-1"></i>
                      <span className="fs-5 fw-bold text-warning me-2">{product.rating}</span>
                      <span className="text-muted">({product.stock || 0} in stock)</span>
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <h2 className="display-5 fw-bold text-success mb-0">
                    ${product.price}
                  </h2>
                  <small className="text-muted">Price per unit</small>
                </div>

                <hr />

                {/* Quantity Selector */}
                <div className="row g-3 align-items-center mb-4">
                  <div className="col-auto">
                    <label className="form-label fw-bold fs-6 mb-0">Quantity:</label>
                  </div>
                  <div className="col-auto">
                    <div className="input-group input-group-sm" style={{ maxWidth: '150px' }}>
                      <button 
                        className="btn btn-outline-secondary px-3"
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      >
                        -
                      </button>
                      <input 
                        type="number" 
                        className="form-control text-center fw-bold border-0 px-2"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        style={{ fontSize: '1.2rem' }}
                      />
                      <button 
                        className="btn btn-outline-secondary px-3"
                        onClick={() => setQuantity(prev => prev + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="col-auto">
                    <span className="fs-5 fw-bold text-success">
                      Total: ${itemTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <div className="d-grid gap-3 mb-4">
                  <button
                    className={`btn btn-success btn-lg px-5 py-3 fw-bold rounded-pill fs-5 ${added ? 'btn-success' : ''}`}
                    style={{ 
                      backgroundColor: '#28a745', 
                      borderColor: '#28a745',
                      boxShadow: '0 4px 15px rgba(40, 167, 69, 0.4)'
                    }}
                    onClick={handleAddToCart}
                  >
                    {added ? (
                      <>
                        <i className="bi bi-check-circle-fill me-2"></i>
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <i className="bi bi-cart-plus me-2"></i>
                        🛒 Add to Cart
                      </>
                    )}
                  </button>
                  
                  <div className="d-flex gap-2">
                    <Link 
                      href="/products" 
                      className="btn btn-outline-secondary flex-fill px-4 py-2 rounded-pill"
                    >
                      ← Back to Shop
                    </Link>
                    <button className="btn btn-outline-danger px-4 py-2 rounded-pill">
                      ❤️ Wishlist
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="mb-4">
                  <h5 className="fw-bold mb-3" style={{ color: '#2c3e50' }}>Product Details</h5>
                  <ul className="list-unstyled">
                    <li className="mb-2"><strong>SKU:</strong> {product.id}</li>
                    <li className="mb-2"><strong>Brand:</strong> Shoppy Premium</li>
                    <li className="mb-2"><strong>Category:</strong> Electronics</li>
                    <li className="mb-2"><strong>Weight:</strong> 1.2kg</li>
                  </ul>
                </div>

                {/* Delivery Info */}
                <div className="alert alert-success border-0 shadow-sm" role="alert">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-truck fs-4 me-3 text-success"></i>
                    <div>
                      <strong>Free Shipping</strong> on orders over $50 • 
                      <strong>30-day returns</strong> • 
                      <strong>Secure checkout</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
