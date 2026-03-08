"use client"

import { useAppContext } from "../context/AppContext"
import Link from "next/link"
import { useEffect, useState } from "react"

const Cart: React.FC = () => {
  const { cart, removeFromCart, totalPrice, clearCart } = useAppContext()
  const [showSuccess, setShowSuccess] = useState(false)

  console.log("Cart data in cart.tsx:", cart)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // ✅ PERFECT CHECKOUT - CLEARS CART AFTER OK CLICK
  const handleCheckout = () => {
    if (totalPrice === 0) {
      alert("Your cart is empty!")
      return
    }

    // Show processing state
    setShowSuccess(true)
    
    // 3 second simulation + success message
    setTimeout(() => {
      setShowSuccess(false)
      alert(`Order placed successfully! Total: $${totalPrice.toFixed(2)}\nThank you for shopping with Shoppy! 🎉`)
      
      // ✅ CLEARS CART INSTANTLY AFTER OK
      clearCart()
    }, 3000)
  }

  if (cart.length === 0) {
    return (
      <div className="py-5 min-vh-100 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center py-5">
              <div className="display-4 text-muted mb-4">🛒</div>
              <h2 className="display-5 fw-bold text-muted mb-4">Your Cart is Empty</h2>
              <p className="lead text-muted mb-5">
                No products in cart. Add some from the products page!
              </p>
              <Link href="/products" className="btn btn-primary btn-lg px-5 py-3">
                🛍️ Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-5 min-vh-100 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="d-flex justify-content-between align-items-center mb-5">
              <h1 className="display-5 fw-bold">🛒 Shopping Cart ({cart.length} items)</h1>
              <Link href="/products" className="btn btn-outline-primary">
                🛍️ Continue Shopping
              </Link>
            </div>

            {/* Cart Items Table */}
            <div className="card shadow-lg border-0 mb-5">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-dark">
                      <tr>
                        <th className="border-0 py-4">Product</th>
                        <th className="border-0 py-4">Price</th>
                        <th className="border-0 py-4">Quantity</th>
                        <th className="border-0 py-4">Total</th>
                        <th className="border-0 py-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item) => (
                        <tr key={item.id}>
                          <td className="py-4 align-middle">
                            <div className="d-flex align-items-center">
                              <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="rounded-3 me-3 shadow-sm"
                                style={{ width: "80px", height: "80px", objectFit: "cover" }}
                              />
                              <div>
                                <h6 className="mb-1 fw-bold">{item.title}</h6>
                                <small className="text-muted">ID: {item.id}</small>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 align-middle">
                            <strong className="fs-5">${item.price.toFixed(2)}</strong>
                          </td>
                          <td className="py-4 align-middle">
                            <span className="badge bg-primary fs-6 px-4 py-2 fw-bold">
                              {item.qty}
                            </span>
                          </td>
                          <td className="py-4 align-middle">
                            <strong className="fs-5 text-success">${(item.price * item.qty).toFixed(2)}</strong>
                          </td>
                          <td className="py-4 align-middle">
                            <button
                              className="btn btn-outline-danger btn-sm px-3 py-2 fw-medium"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <i className="bi bi-trash me-1"></i>Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Order Summary + CHECKOUT */}
            <div className="row">
              <div className="col-lg-7"></div>
              <div className="col-lg-5">
                <div className="card shadow-xl border-0 sticky-top" style={{ top: '20px' }}>
                  <div className="card-body p-4">
                    <h4 className="card-title mb-4 fw-bold">Order Summary</h4>
                    
                    <div className="d-flex justify-content-between mb-3 fs-5">
                      <span>Subtotal ({cart.length} items):</span>
                      <strong>${totalPrice.toFixed(2)}</strong>
                    </div>
                    
                    <div className="d-flex justify-content-between mb-4 fs-5 text-muted">
                      <span>Shipping:</span>
                      <span>FREE</span>
                    </div>
                    
                    <hr className="my-3" />
                    
                    <div className="d-flex justify-content-between align-items-center mb-4 fs-3 fw-bold">
                      <span>Total:</span>
                      <strong className="text-success">${totalPrice.toFixed(2)}</strong>
                    </div>

                    {/* ✅ PERFECT CHECKOUT BUTTON */}
                    <button 
                      className={`btn btn-success btn-lg w-100 mb-3 fs-5 fw-bold rounded-pill position-relative overflow-hidden ${showSuccess ? 'btn-success' : ''}`}
                      style={{ 
                        backgroundColor: '#28a745', 
                        borderColor: '#28a745',
                        boxShadow: '0 4px 20px rgba(40, 167, 69, 0.4)',
                        height: '60px'
                      }}
                      onClick={handleCheckout}
                      disabled={showSuccess}
                    >
                      {showSuccess ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" style={{ width: '20px', height: '20px' }} />
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-credit-card me-2"></i>
                          💳 Proceed to Checkout
                        </>
                      )}
                    </button>

                    {/* Payment options */}
                    <div className="text-center text-muted small mb-3">
                      <div className="d-flex justify-content-center gap-3 mb-2">
                        <i className="bi bi-credit-card-fill text-primary fs-5"></i>
                        <i className="bi bi-paypal text-warning fs-5"></i>
                        <i className="bi bi-cash-stack text-success fs-5"></i>
                      </div>
                      <span>Secure checkout • Money back guarantee</span>
                    </div>

                    <Link href="/products" className="btn btn-outline-secondary w-100 rounded-pill py-2">
                      ← Continue Shopping
                    </Link>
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

export default Cart
