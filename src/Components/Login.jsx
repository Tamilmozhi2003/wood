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

 <div class="container min-vh-100 d-flex align-items-center justify-content-center">
    <div class="col-12 col-sm-8 col-md-5 col-lg-4">
      <div class="card shadow-sm border-0 p-4">
        <h3 class="text-center fw-bold mb-5">Furniture Store Login</h3>
        <p class="text-center text-muted mb-4">
          Login to explore stylish furniture for your home
        </p>

        <form>
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" placeholder="Enter your email" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" placeholder="Enter your password" required />
          </div>

          <button type="submit" class="btn btn-warning w-100">Login</button>
        </form>

        <p class="text-center mt-3 mb-0">
          <small>Don’t have an account? <a href="#">Register</a></small>
        </p>
      </div>
    </div>
  </div>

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