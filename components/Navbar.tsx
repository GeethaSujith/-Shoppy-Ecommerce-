"use client"
import { useState } from "react"
import Link from "next/link"

interface NavbarProps {
  cartCount: number
  activePage: "home" | "products" | "cart" | "about" | "contact" | "login"
  user: {
    loggedIn: boolean
    name: string
  }
  onLogout: () => void
}

const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  activePage,
  user,
  onLogout,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <nav 
      className="navbar navbar-expand-lg fixed-top" 
      style={{ 
        backgroundColor: '#9575e0', 
        boxShadow: '0 2px 10px rgba(139, 92, 246, 0.3)',
        zIndex: 1030
      }}
    >
      <div className="container-fluid">
        <Link 
          href="/" 
          className="navbar-brand fw-bold fs-4 text-dark" 
          style={{ color: '#000000 !important' }}
          onClick={() => setIsMobileOpen(false)}
        >
          Shoppy 🛍️
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle navigation"
          style={{ 
            borderColor: '#000000 !important',
            padding: '4px 8px'
          }}
        >
          <span 
            className="navbar-toggler-icon" 
            style={{ 
              backgroundImage: 'url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 30 30\'%3e%3cpath stroke=\'rgba%280, 0, 0, 0.75%29\' stroke-linecap=\'round\' stroke-miterlimit=\'10\' stroke-width=\'2\' d=\'M4 7h22M4 15h22M4 23h22\'/%3e%3c/svg%3e")'
            }}
          />
        </button>

        {/* Collapsible Content */}
        <div className={`navbar-collapse collapse ${isMobileOpen ? 'show' : ''}`} id="navbarNav">
          {/* Main Navigation Links */}
          <div className="navbar-nav mx-auto my-3 my-lg-0">
            <Link
              href="/"
              className={`nav-link px-3 fs-6 fw-medium ${
                activePage === "home" 
                  ? "text-warning fw-bold border-bottom border-warning border-3 pb-1" 
                  : "text-dark"
              }`}
              style={{ color: activePage === "home" ? '#FFC107' : '#000000' }}
              onClick={() => setIsMobileOpen(false)}
            >
              Home
            </Link>
            
            <Link
              href="/products"
              className={`nav-link px-3 fs-6 fw-medium ${
                activePage === "products" 
                  ? "text-warning fw-bold border-bottom border-warning border-3 pb-1" 
                  : "text-dark"
              }`}
              style={{ color: activePage === "products" ? '#FFC107' : '#000000' }}
              onClick={() => setIsMobileOpen(false)}
            >
              Products
            </Link>
            
            <Link
              href="/about"
              className={`nav-link px-3 fs-6 fw-medium ${
                activePage === "about" 
                  ? "text-warning fw-bold border-bottom border-warning border-3 pb-1" 
                  : "text-dark"
              }`}
              style={{ color: activePage === "about" ? '#FFC107' : '#000000' }}
              onClick={() => setIsMobileOpen(false)}
            >
              About
            </Link>
            
            <Link
              href="/contact"
              className={`nav-link px-3 fs-6 fw-medium ${
                activePage === "contact" 
                  ? "text-warning fw-bold border-bottom border-warning border-3 pb-1" 
                  : "text-dark"
              }`}
              style={{ color: activePage === "contact" ? '#FFC107' : '#000000' }}
              onClick={() => setIsMobileOpen(false)}
            >
              Contact
            </Link>
          </div>

          {/* Right Section - Cart & User */}
          <div className="d-flex align-items-center ms-lg-3">
            {/* Cart Button */}
            <Link
              href="/cart"
              className={`btn btn-outline-dark btn-sm me-3 px-4 py-2 fs-6 fw-medium rounded-pill text-decoration-none d-flex align-items-center ${
                activePage === "cart" 
                  ? "text-warning fw-bold border-warning" 
                  : ""
              }`}
              style={{ 
                backgroundColor: 'rgba(128, 32, 218, 0.95)',
                borderColor: '#000000',
                color: activePage === "cart" ? '#FFC107' : '#000000'
              }}
              onClick={() => setIsMobileOpen(false)}
            >
              Cart 🛒 
              {cartCount > 0 && (
                <span 
                  className="badge bg-danger ms-2 position-relative" 
                  style={{ 
                    top: '-1px', 
                    fontSize: '0.75rem',
                    minWidth: '20px',
                    height: '20px'
                  }}
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Section */}
            {user.loggedIn ? (
              <>
                <span className="navbar-text text-dark me-3 fs-6 fw-medium d-none d-md-inline">
                  👋 Hi, {user.name}
                </span>
                <button 
                  className="btn btn-dark btn-sm px-4 py-2 fw-medium rounded-pill" 
                  onClick={(e) => {
                    e.preventDefault()
                    onLogout()
                    setIsMobileOpen(false)
                  }}
                  style={{ 
                    backgroundColor: '#000000', 
                    borderColor: '#000000',
                    color: '#FFFFFF'
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className={`btn btn-dark btn-sm px-4 py-2 fw-medium rounded-pill ms-2 ${
                  activePage === "login" ? "text-warning fw-bold" : ""
                }`}
                style={{ 
                  backgroundColor: '#000000', 
                  borderColor: '#000000',
                  color: activePage === "login" ? '#FFC107' : '#FFFFFF'
                }}
                onClick={() => setIsMobileOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
