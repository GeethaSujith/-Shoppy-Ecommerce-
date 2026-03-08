import React from "react"

const Contact: React.FC = () => {
  return (
    <div className="py-5 bg-light min-vh-100" style={{ 
      backgroundColor: '#FFF8DC',  // ✅ LIGHT YELLOW
      backgroundImage: 'linear-gradient(135deg, #FFF8DC 0%, #FFF2CC 100%)'
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="text-center mb-5 pb-5">
              <h1 className="display-3 fw-bold text-dark mb-3">
                Get In Touch
              </h1>
              <p className="lead text-muted fs-4">
                We'd love to hear from you. Send us a message!
              </p>
            </div>

            <div className="row g-5">
              {/* Contact Info Cards */}
              <div className="col-lg-4">
                <div className="card h-100 border-0 shadow-lg hover-shadow">
                  <div className="card-body text-center p-5">
                    <div className="display-4 text-primary mb-3">📧</div>
                    <h4 className="card-title mb-3">Email</h4>
                    <p className="card-text fs-5 text-muted mb-4">
                      support@mystore.com
                    </p>
                    <a 
                      href="mailto:support@mystore.com" 
                      className="btn btn-outline-primary btn-lg px-4"
                    >
                      Send Email
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="card h-100 border-0 shadow-lg hover-shadow">
                  <div className="card-body text-center p-5">
                    <div className="display-4 text-success mb-3">📞</div>
                    <h4 className="card-title mb-3">Phone</h4>
                    <p className="card-text fs-5 text-muted mb-4">
                      +1 (555) 123-4567
                    </p>
                    <a 
                      href="tel:+15551234567" 
                      className="btn btn-outline-success btn-lg px-4"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="card h-100 border-0 shadow-lg hover-shadow">
                  <div className="card-body text-center p-5">
                    <div className="display-4 text-info mb-3">📍</div>
                    <h4 className="card-title mb-3">Visit Us</h4>
                    <p className="card-text fs-5 text-muted mb-4">
                      123 Commerce Street<br/>
                      Business City, BC 12345
                    </p>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-info btn-lg px-4"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="row mt-5">
              <div className="col-12">
                <div className="card border-0 shadow-xl">
                  <div className="card-body p-5">
                    <h3 className="text-center mb-5">📝 Send Message</h3>
                    <form className="row g-4">
                      <div className="col-md-6">
                        <label className="form-label fs-5 fw-bold">Name</label>
                        <input type="text" className="form-control form-control-lg" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fs-5 fw-bold">Email</label>
                        <input type="email" className="form-control form-control-lg" />
                      </div>
                      <div className="col-12">
                        <label className="form-label fs-5 fw-bold">Message</label>
                        <textarea 
                          rows={5}
                          className="form-control form-control-lg"
                          placeholder="Tell us how we can help..."
                        ></textarea>
                      </div>
                      <div className="col-12 text-center">
                        <button type="submit" className="btn btn-primary btn-lg px-5">
                          Send Message
                        </button>
                      </div>
                    </form>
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

export default Contact
