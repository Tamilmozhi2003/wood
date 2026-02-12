import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/img1.jpg';
import image2 from '../assets/images/img2.jpg';
import image3 from '../assets/images/img3.jpg';

function Home() {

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
      
      

    
      <div className="text-dark">

      
        <section
          className="text-center text-white d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '90vh',
          }}
        >
           
         <div className="container text-white">
  <div className="row">
    <div className="col-md-6">
      <h1 className="fw-bold">Discover Your Perfect Furniture Style</h1>
      <p>Welcome to EverWood Furniture Studio, where thoughtful design meets everyday comfort.</p>
      <p>Explore premium furniture crafted for comfort, beauty, and everyday living.</p>
      <Link to="/About" className="btn btn-warning badge-btn">
        Shop Furniture
      </Link>
    </div>
  </div>
</div>

</section>
</div>
<div className="container py-5">

  <div className="row align-items-center hero">
    <div className="col-md-6">
      
      <h1 className="fw-bold mt-2">Experience Modern Luxury in Furniture</h1>
      <p>
        We design premium furniture that blends comfort, durability, and elegance for your perfect living space.
      </p>
      <Link to="/Products" className="btn btn-warning badge-btn">
        Explore
      </Link>
    </div>

    <div className="col-md-6 mt-4 mt-md-0"data-aos="flip-up">
      <img
        src={image3}
        alt="Furniture"
        className="img-fluid rounded-4"
      />
    </div>
  </div>

  <div className="row text-center mt-5 g-4 bg darkgreen">
    <div className="col-md-4">
      <div className="icon-box">
        <h5>Affordable Price</h5>
        <p>Premium quality at best price</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="icon-box">
        <h5>Fast Delivery</h5>
        <p>Quick & safe furniture delivery</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="icon-box">
        <h5>Expert Team</h5>
        <p>Professional furniture designers</p>
      </div>
    </div>
  </div>

  <div className="row align-items-center mt-5"data-aos="flip-left">
    <div className="col-md-4"data-aos="flip-left">
      <img
            src={image2}
            alt="Custom Furniture"
            className="img-fluid rounded-3"
          />
    </div>

    <div className="col-md-8">
      <h5 className="text-muted mt-3">ABOUT US</h5>
      <h2>Turning Your Furniture Dreams into Reality</h2>
      <p>
        We create stylish, durable, and modern furniture pieces that elevate homes and offices. 
        Our designs combine craftsmanship with contemporary trends to deliver comfort and beauty.
      </p>

      <div className="row text-center mt-3">
        <div className="col-4">
          <h5>250+</h5>
          <small>Happy Clients</small>
        </div>
        <div className="col-4">
          <h5>35+</h5>
          <small>Design Experts</small>
        </div>
        <div className="col-4">
          <h5>99%</h5>
          <small>Satisfaction</small>
        </div>
      </div>
    </div>
  </div>

  <div className="mt-5 p-4 rounded-4">
    <div className="d-flex justify-content-between align-items-center text-black mb-3">
      <div>
        
        <h3 className="text-center">Explore Our Furniture Services</h3>
      </div>
      
    </div>

    <div className="row g-4">
      <div className="col-md-4"data-aos="flip-left">
        <div className="service-card">
          <img
            src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
            alt="Custom Furniture"
            className="img-fluid rounded-3"
          />
          <h5 className="mt-3">Custom Furniture</h5>
          <p>We craft personalized furniture based on your space and style.</p>
        </div>
      </div>

      <div className="col-md-4"data-aos="flip-left">
        <div className="service-card">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
            alt="Home Interior Design"
            className="img-fluid rounded-3"
          />
          <h5 className="mt-3">Home Interior Design</h5>
          <p>Complete furniture solutions for modern homes.</p>
        </div>
      </div>

      <div className="col-md-4"data-aos="flip-left">
        <div className="service-card">
          <img
            src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
            alt="Office Furniture"
            className="img-fluid rounded-3"
          />
          <h5 className="mt-3">Office Furniture</h5>
          <p>Stylish and ergonomic furniture for workspaces.</p>
        </div>
      </div>
    </div>
  </div>

</div>
<section class="process-section">
  <div class="container">
    <div class="text-center mb-5">
      <p class="text-uppercase text-muted mb-1">— Our Work Process —</p>
      <h2 class="process-title">
        Our Furniture Process: <span>Crafting Comfort</span>
      </h2>
    </div>

    <div class="row text-center align-items-center">

     
      <div class="col-md-3 mb-4">
        <div class="process-icon">
          🛋️
          
        </div>
        <h5 class="mt-3">Consultation</h5>
        <p>We understand your space, style, and comfort needs.</p>
      </div>

      <div class="col-md-1 d-none d-md-block">
        <div class="line"></div>
      </div>

      
      
      <div class="col-md-3 mb-4">
        <div class="process-icon">
          🪵
          
        </div>
        <h5 class="mt-3">Crafting</h5>
        <p>Skilled artisans build with premium quality materials.</p>
      </div>

      <div class="col-md-1 d-none d-md-block">
        <div class="line"></div>
      </div>

    
      <div class="col-md-3 mb-4">
        <div class="process-icon">
          🚚
          
        </div>
        <h5 class="mt-3">Delivery</h5>
        <p>We deliver and install your furniture safely at home.</p>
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

export default Home;