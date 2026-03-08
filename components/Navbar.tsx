"use client"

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
  return (
    <nav className="navbar navbar-expand-lg" style={{ 
      backgroundColor: '#9575e0',  // ✅ PURPLE BACKGROUND
      boxShadow: '0 2px 10px rgba(139, 92, 246, 0.3)'
    }}>
      <div className="container-fluid">
        {/* LEFT: Shoppy Logo - BLACK TEXT */}
        <Link href="/" className="navbar-brand fw-bold fs-4 text-dark" style={{ color: '#000000 !important' }}>
         Shoppy  🛍️
        </Link>

        {/* CENTER: Main Menu - BLACK TEXT */}
        <div className="navbar-nav mx-auto">
          <Link
            href="/"
            className={`nav-link px-3 fs-6 fw-medium ${
              activePage === "home" 
                ? "text-warning fw-bold border-bottom border-warning border-3 pb-1" 
                : "text-dark"
            }`}
            style={{ color: activePage === "home" ? '#FFC107' : '#000000' }}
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
          >
            Contact
          </Link>
        </div>

        {/* RIGHT: Cart + Login - BLACK TEXT */}
        <div className="d-flex align-items-center">
          {/* Cart Button - RIGHT SIDE */}
          <Link
            href="/cart"
            className={`btn btn-outline-dark btn-sm me-3 px-4 py-2 fs-6 fw-medium rounded-pill ${
              activePage === "cart" 
                ? "text-warning fw-bold border-warning" 
                : ""
            }`}
            style={{ 
              backgroundColor: 'rgba(128, 32, 218, 0.95)',
              borderColor: '#000000',
              color: activePage === "cart" ? '#FFC107' : '#000000'
            }}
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

          {/* Login/Logout */}
          {user.loggedIn ? (
            <>
              <span className="navbar-text text-dark me-3 fs-6 fw-medium">
                👋 Hi, {user.name}
              </span>
              <button 
                className="btn btn-dark btn-sm px-4 py-2 fw-medium rounded-pill" 
                onClick={onLogout}
                style={{ backgroundColor: '#000000', borderColor: '#000000' }}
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
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
