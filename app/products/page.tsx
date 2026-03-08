"use client"

import { useState, useEffect, useMemo } from "react"
import { Product, useAppContext } from "../../context/AppContext"
import ProductCard from "../../components/ProductCard"
import Link from "next/link"

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])  // ✅ ALL products
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([])  // ✅ Visible products
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [page, setPage] = useState(1)  // ✅ PAGINATION
  const PRODUCTS_PER_PAGE = 12
  const { cart } = useAppContext()

  // ✅ FETCH ALL PRODUCTS
  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=100`)  // Get more products
      .then(res => res.json())
      .then(data => {
        setAllProducts(data.products)
        setDisplayedProducts(data.products.slice(0, PRODUCTS_PER_PAGE))
        setLoading(false)
      })
  }, [])

  // ✅ LOAD MORE HANDLER
  const loadMore = () => {
    setLoadingMore(true)
    const nextPage = page + 1
    const startIndex = nextPage * PRODUCTS_PER_PAGE
    const newProducts = allProducts.slice(0, startIndex)
    
    setDisplayedProducts(newProducts)
    setPage(nextPage)
    setTimeout(() => setLoadingMore(false), 1000)  // Simulate loading
  }

  // ✅ FILTER PRODUCTS BY SEARCH
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return displayedProducts
    
    return displayedProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [displayedProducts, searchTerm])

  const hasMore = displayedProducts.length < allProducts.length && !searchTerm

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
    <div className="py-5 min-vh-100" style={{ 
      backgroundColor: '#FFF8DC',
      backgroundImage: 'linear-gradient(135deg, #FFF8DC 0%, #FFF2CC 100%)'
    }}>
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-4" style={{ color: '#2c3e50' }}>
            🛍️ Our Products ({filteredProducts.length})
          </h1>
          <p className="lead fs-4 text-muted mb-4">
            Discover amazing products at unbeatable prices
          </p>
          
          {/* ✅ WORKING SEARCH BAR */}
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8">
              <div className="input-group input-group-lg shadow-lg rounded-pill bg-white">
                <span className="input-group-text bg-transparent border-0 px-4">
                  <i className="bi bi-search text-muted fs-5"></i>
                </span>
                <input 
                  type="text" 
                  className="form-control border-0 px-4 fs-5 bg-transparent" 
                  placeholder="Search products by name, category or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    className="btn btn-outline-secondary border-0 px-4" 
                    onClick={() => setSearchTerm("")}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ✅ SEARCH RESULTS */}
        {searchTerm && (
          <div className="row mb-4">
            <div className="col-12">
              <div className="alert alert-info border-0 shadow-sm">
                <div className="d-flex align-items-center">
                  <i className="bi bi-search fs-4 me-3"></i>
                  <div>
                    <strong>Search Results:</strong> Found {filteredProducts.length} products for 
                    "<em>{searchTerm}</em>"
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ✅ PRODUCTS GRID */}
        <div className="row g-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <div className="display-4 text-muted mb-4">🔍</div>
              <h3 className="fw-bold mb-4">No products found</h3>
              <button 
                className="btn btn-primary btn-lg px-5" 
                onClick={() => setSearchTerm("")}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* ✅ WORKING LOAD MORE BUTTON */}
        {hasMore && !searchTerm && (
          <div className="text-center mt-5">
            <button 
              className="btn btn-outline-primary btn-lg px-5 rounded-pill shadow-lg"
              onClick={loadMore}  // ✅ NOW WORKS!
              disabled={loadingMore}
            >
              {loadingMore ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Loading more...
                </>
              ) : (
                `Load More Products (+${PRODUCTS_PER_PAGE})`
              )}
            </button>
            <p className="text-muted mt-3">
              Showing {displayedProducts.length} of {allProducts.length} products
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
