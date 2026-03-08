import React from "react"

const About: React.FC = () => {
  return (
    <div className="py-5 bg-light min-vh-100" style={{ 
      backgroundColor: '#FFF8DC',  // ✅ LIGHT YELLOW
      backgroundImage: 'linear-gradient(135deg, #FFF8DC 0%, #FFF2CC 100%)'
    }}>
      <div className="container">
        {/* Hero Section */}
        <div className="row justify-content-center text-center mb-5 pb-5">
          <div className="col-lg-8">
            <h1 className="display-3 fw-bold text-dark mb-4">
              Welcome to <span className="text-primary">Shoppy</span>
            </h1>
            <p className="lead fs-3 text-muted mb-4">
              Your one-stop destination for quality products at unbeatable prices. 
              Shop with confidence, save with every purchase.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <a href="/products" className="btn btn-primary btn-lg px-5 py-3">
                🛍️ Shop Now
              </a>
              <a href="/#features" className="btn btn-outline-primary btn-lg px-5 py-3">
                Why Shoppy?
              </a>
            </div>
          </div>
        </div>

        {/* Our Story Section */}
        <div className="row g-5 mb-5">
          <div className="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&fit=crop" 
              className="img-fluid rounded-4 shadow-lg"
              alt="Shoppy Warehouse"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </div>
          <div className="col-lg-6 d-flex align-items-center">
            <div>
              <h2 className="display-5 fw-bold mb-4 text-primary">Our Story</h2>
              <p className="lead mb-4">
                Founded in 2025, <strong>Shoppy</strong> was born from a simple idea: 
                make online shopping faster, cheaper, and more reliable for everyone.
              </p>
              <p className="fs-5 text-muted">
                From a small garage operation to serving thousands of happy customers, 
                we've grown while staying true to our roots - putting you first.
              </p>
              <div className="mt-4">
                <span className="badge bg-success fs-6 px-3 py-2 me-2 mb-2">10K+</span>
                <span className="badge bg-info fs-6 px-3 py-2 me-2 mb-2">Happy Customers</span>
                <span className="badge bg-warning fs-6 px-3 py-2">5000+ Products</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="row g-4 mb-5">
          <h2 className="text-center display-5 fw-bold mb-5">Why Shop at Shoppy?</h2>
          <div className="col-lg-3 col-md-6">
            <div className="text-center p-4 h-100 border rounded-4 shadow-sm hover-shadow">
              <div className="display-4 text-primary mb-3">🚚</div>
              <h4 className="mb-3">Fast Delivery</h4>
              <p className="text-muted">Same-day delivery in major cities, 2-3 days everywhere else.</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="text-center p-4 h-100 border rounded-4 shadow-sm hover-shadow">
              <div className="display-4 text-success mb-3">💰</div>
              <h4 className="mb-3">Best Prices</h4>
              <p className="text-muted">Price match guarantee + exclusive deals daily.</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="text-center p-4 h-100 border rounded-4 shadow-sm hover-shadow">
              <div className="display-4 text-info mb-3">✅</div>
              <h4 className="mb-3">Quality Guaranteed</h4>
              <p className="text-muted">30-day returns, 1-year warranty on electronics.</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="text-center p-4 h-100 border rounded-4 shadow-sm hover-shadow">
              <div className="display-4 text-warning mb-3">🛡️</div>
              <h4 className="mb-3">Secure Shopping</h4>
              <p className="text-muted">SSL encrypted, trusted payment gateways.</p>
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="row g-5 align-items-center mb-5">
          <div className="col-lg-6 order-lg-2">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&fit=crop" 
              className="img-fluid rounded-4 shadow-lg"
              alt="Happy Shoppy Customers"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </div>
          <div className="col-lg-6 order-lg-1">
            <h2 className="display-5 fw-bold mb-4">Our Mission</h2>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="d-flex align-items-start mb-4">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                    1
                  </div>
                  <div>
                    <h5 className="mb-2">Affordable Quality</h5>
                    <p className="text-muted mb-0">Premium products you love at prices you can afford.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-start mb-4">
                  <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                    2
                  </div>
                  <div>
                    <h5 className="mb-2">Lightning Fast</h5>
                    <p className="text-muted mb-0">From click to doorstep in record time.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-start mb-4">
                  <div className="bg-info text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                    3
                  </div>
                  <div>
                    <h5 className="mb-2">Zero Hassle</h5>
                    <p className="text-muted mb-0">Easy returns, live support, total peace of mind.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-start">
                  <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                    4
                  </div>
                  <div>
                    <h5 className="mb-2">Everyday Low Prices</h5>
                    <p className="text-muted mb-0">No gimmicks, just the best prices every day.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="row text-center g-4 mb-5">
          <div className="col-md-3">
            <div className="display-4 fw-bold text-primary mb-2">10K+</div>
            <p className="fs-5 text-muted">Happy Customers</p>
          </div>
          <div className="col-md-3">
            <div className="display-4 fw-bold text-success mb-2">5000+</div>
            <p className="fs-5 text-muted">Products Available</p>
          </div>
          <div className="col-md-3">
            <div className="display-4 fw-bold text-info mb-2">99.9%</div>
            <p className="fs-5 text-muted">Order Success Rate</p>
          </div>
          <div className="col-md-3">
            <div className="display-4 fw-bold text-warning mb-2">24/7</div>
            <p className="fs-5 text-muted">Customer Support</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-5 bg-white rounded-4 shadow-lg">
          <h2 className="display-5 fw-bold mb-4">Ready to Shop?</h2>
          <p className="lead mb-4">Join thousands of satisfied customers today!</p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <a href="/products" className="btn btn-primary btn-lg px-5 py-3">
              🛍️ Browse Products
            </a>
            <a href="/cart" className="btn btn-outline-primary btn-lg px-5 py-3">
              🛒 View Cart
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
