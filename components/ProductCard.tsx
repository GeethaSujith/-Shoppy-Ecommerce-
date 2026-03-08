"use client"

import { useAppContext } from "../context/AppContext"
import Link from "next/link"
import { Product } from "../context/AppContext"
import { useState } from "react"

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useAppContext()
  const [adding, setAdding] = useState(false)

  const handleAddToCart = async () => {
    setAdding(true)
    addToCart(product)
    setTimeout(() => setAdding(false), 1000)
  }

  return (
    <div className="col-xl-3 col-lg-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm" style={{ 
        backgroundColor: '#E8F5E8',  // ✅ PALE GREEN
        borderColor: '#A8D5A8',
        transition: 'all 0.3s ease'
      }} 
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}  
      >
        <img
          src={product.thumbnail}
          className="card-img-top"
          alt={product.title}
          style={{ 
            height: "220px", 
            objectFit: "contain",
            borderBottom: '3px solid #28a745'
          }}
        />
        <div className="card-body d-flex flex-column p-3">
          <h6 className="card-title text-truncate mb-2" style={{ color: '#2c3e50', fontWeight: '600' }}>
            {product.title}
          </h6>
          
          {/* ✅ PRICE + ADD TO CART SIDE BY SIDE */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="text-success fw-bold mb-0" style={{ fontSize: '1.4rem' }}>
              ${product.price}
            </h5>
            <button
              className={`btn btn-success btn-sm px-3 py-1 fw-bold rounded-pill ${adding ? 'btn-success' : ''}`}
              style={{ 
                backgroundColor: '#28a745', 
                borderColor: '#28a745',
                fontSize: '0.85rem',
                minWidth: '75px'
              }}
              onClick={handleAddToCart}
              disabled={adding}
            >
              {adding ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1" style={{ width: '12px', height: '12px' }}></span>
                  Adding...
                </>
              ) : (
                '🛒 Add'
              )}
            </button>
          </div>

          {/* ✅ SMALL VIEW DETAILS BUTTON */}
          <Link
            href={`/products/${product.id}`}
            className="btn btn-outline-success btn-sm w-100 mt-auto fw-medium rounded-pill"
            style={{ 
              borderColor: '#28a745',
              color: '#28a745',
              fontSize: '0.85rem',
              padding: '0.4rem 1rem'
            }}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
