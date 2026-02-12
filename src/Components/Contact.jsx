import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'darkgreen' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
        FURNISTYLE
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              
              <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
               
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <h2 className="mt-2">Contact</h2>
      <p className="fw-bold">We’re here to help you find the perfect furniture for your home. Reach out to us for product details, custom orders, or service support.</p>
     

<div className="container my-5">
  <div className="row align-items-center g-4">

    {/* Left: Get in Touch */}
    <div className="col-12 col-md-6">
      <h2 className="fw-bold mb-3">Get in Touch 💬</h2>
      <p className="text-muted mb-3">
         Our team is happy to guide you with design ideas and size selection. Visit our store or contact us online for quick assistance.
         Your comfort and satisfaction matter to us. Let’s build your dream home together.
      </p>

      <ul className="list-unstyled">
        <li className="mb-2">📍 <strong>Address:</strong> Chennai, India</li>
        <li className="mb-2">📞 <strong>Phone:</strong> +91 76887 48528</li>
        <li className="mb-2">✉️ <strong>Email:</strong> furniture@gmail.com</li>
        <li className="mb-2">⏰ <strong>Hours:</strong> Mon – Sat, 10 AM – 7 PM</li>
      </ul>

      <p className="small text-muted">
        Follow us on Instagram for new launches.
      </p>
    </div>

    {/* Right: Contact Form */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">Send Us a Message</h5>

        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Write your message..." required></textarea>
          </div>

          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Submit Message
          </button>
        </form>
      </div>
    </div>

  </div>
</div>
<section className="py-5 bg-light">
      <div className="container-fluid">
        <div className="row text-center mb-4">
          <div className="col-12">
            <h2 className="fw-bold">Why Contact Us?</h2>
            <p className="text-muted">
              We’re here to make your furniture journey simple, smooth, and satisfying.
            </p>
          </div>
        </div>

        <div className="row g-4 px-4">
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 text-center border-0 shadow-sm p-4">
              <div className="fs-2 mb-2">🎯</div>
              <h6 className="fw-bold">Personalized Guidance</h6>
              <p className="small text-muted">
                Get expert help to choose furniture that fits your space and style.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 text-center border-0 shadow-sm p-4">
              <div className="fs-2 mb-2">🛠️</div>
              <h6 className="fw-bold">Custom Orders</h6>
              <p className="small text-muted">
                Request custom sizes, designs, and finishes for your home.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 text-center border-0 shadow-sm p-4">
              <div className="fs-2 mb-2">🚚</div>
              <h6 className="fw-bold">Delivery Updates</h6>
              <p className="small text-muted">
                Track your orders and get clear delivery timelines.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 text-center border-0 shadow-sm p-4">
              <div className="fs-2 mb-2">🤝</div>
              <h6 className="fw-bold">After-Sales Support</h6>
              <p className="small text-muted">
                We’re here for warranty, repairs, and product care support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

<footer class="footer-section mt-5">
  <div class="container py-5">
    <div class="row text-white gy-4">

      
      <div class="col-12 col-md-3">
        <h4 class="fw-bold">WOODCRAFT</h4>
        <p class="small mb-1">Premium Furniture & Home Decor</p>
        <p class="small mb-1">Crafted for Comfort & Style</p>
        <p class="small">Visit Our Showroom | Free Delivery Available</p>
      </div>

      
      <div class="col-6 col-md-3">
        <h6 class="fw-semibold">Shop</h6>
        <ul class="list-unstyled footer-links">
          <li>Sofas & Couches</li>
          <li>Beds & Mattresses</li>
          <li>Dining Tables</li>
          <li>Office Furniture</li>
        </ul>
      </div>

      <div class="col-6 col-md-3">
        <h6 class="fw-semibold">Quick Links</h6>
        <ul class="list-unstyled footer-links">
          <li>About Us</li>
          <li>Services</li>
          <li>New Arrivals</li>
          <li>Contact</li>
        </ul>
      </div>

      <div class="col-12 col-md-3">
        <h6 class="fw-semibold">Stay In Touch</h6>
        <ul class="list-unstyled footer-links">
          <li>Facebook</li>
          <li>Instagram</li>
          <li>YouTube</li>
          <li>WhatsApp</li>
        </ul>
      </div>

    </div>

  

    <div class="d-flex flex-column flex-md-row justify-content-between text-muted small">
      <p class="mb-2 mb-md-0">© 2026 WoodCraft Furniture. All rights reserved.</p>
      <p class="mb-0">Privacy Policy | Terms & Conditions</p>
    </div>
  </div>
</footer>
      </>
  );
}

export default Contact;