import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image4 from '../assets/images/p1.jpg';
import image5 from '../assets/images/p2.jpg';
import image6 from '../assets/images/p3.jpg';
import image7 from '../assets/images/p4.jpg';
import image8 from '../assets/images/p5.jpg';
import image9 from '../assets/images/p6.jpg';
import image10 from '../assets/images/p7.jpg';
import image11 from '../assets/images/p8.jpg';
import image12 from '../assets/images/p9.jpg';
import image13 from '../assets/images/p10.jpg';
import image14 from '../assets/images/p10.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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

      <div class="container my-5 text-center">
       
        <h2 class="fw-bold mb-4">Shop By Category</h2>
      
        <div class="row g-4 justify-content-center">
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image4} class="category-img"/>
            <h6 class="mt-2">🛋️ Living Room</h6>
            <small class="text-muted">Sofas & center tables</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image5} class="category-img"/>
            <h6 class="mt-2">🛏️ Bedroom</h6>
            <small class="text-muted">Beds & wardrobes</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image6} class="category-img"/>
            <h6 class="mt-2">🪑 Dining</h6>
            <small class="text-muted">Tables & chairs</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image7} class="category-img"/>
            <h6 class="mt-2">💼 Office Furniture</h6>
            <small class="text-muted">Work desks & chairs</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image8} class="category-img"/>
            <h6 class="mt-2">🌿 Outdoor Furniture</h6>
            <small class="text-muted">Garden & balcony sets</small>
          </div>
      
    </div>
    </div>
<div class="container py-5">
  <h3 class="text-center fw-bold mb-4">Our Furniture Collection</h3>

  <div class="row g-4">

    
    <div class="col-md-6 col-lg-4"data-aos="flip-right">
      <div class="product-card">
        <img src={image9} />
        <div class="product-overlay">
          <div class="product-title">Modern Wooden Sofa Set</div>
          
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    
    <div class="col-md-6 col-lg-4"data-aos="flip-right">
      <div class="product-card">
        <img src={image10} />
        <div class="product-overlay">
          <div class="product-title">Luxury King Size Bed</div>
         
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    
    <div class="col-md-6 col-lg-4"data-aos="flip-right">
      <div class="product-card">
        <img src={image11} />
        <div class="product-overlay">
          <div class="product-title">Premium Dining Table Set</div>
          
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    
    <div class="col-md-6 col-lg-4"data-aos="flip-right">
      <div class="product-card">
        <img src={image12} />
        <div class="product-overlay">
          <div class="product-title">Elegant Study Table</div>
          
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

   
    <div class="col-md-6 col-lg-4"data-aos="flip-right">
      <div class="product-card">
        <img src={image13} />
        <div class="product-overlay">
          <div class="product-title">Minimalist TV Unit</div>
         
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

   
    <div class="col-md-6 col-lg-4"data-aos="flip-right">
      <div class="product-card">
        <img src={image14} />
        <div class="product-overlay">
          <div class="product-title">Modern Wooden Wardrobe</div>
          
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    
  </div>
</div>

    <section className="py-5 bg-light"data-aos="flip-right">
      <div className="container-fluid">
        <div className="row justify-content-center text-center mb-4">
          <div className="col-12">
            <h2 className="fw-bold">Our Furniture Services</h2>
            <p className="text-muted">
              From design to delivery, we take care of everything to make your home comfortable and stylish.
            </p>
          </div>
        </div>

        <div className="row g-4 px-4"data-aos="flip-right">
          <div className="col-12 col-sm-6 col-md-6 col-lg-2">
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div className="fs-2 mb-2">🛋️</div>
              <h6 className="fw-bold">Custom Furniture Design</h6>
              <p className="small">
                Furniture designed to match your space, style, and comfort needs.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-6 col-lg-2"data-aos="flip-right">
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div className="fs-2 mb-2">📐</div>
              <h6 className="fw-bold">Free Home Consultation</h6>
              <p className="small">
                Expert guidance on layout, size, and furniture selection.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-6 col-lg-2"data-aos="flip-right">
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div className="fs-2 mb-2">🚚</div>
              <h6 className="fw-bold">Doorstep Delivery</h6>
              <p className="small">
                Safe and timely delivery with careful packaging.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-6 col-lg-2"data-aos="flip-right">
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div className="fs-2 mb-2">🛠️</div>
              <h6 className="fw-bold">Professional Installation</h6>
              <p className="small">
                Proper assembly and installation for perfect fit.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-6 col-lg-2"data-aos="flip-left">
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div className="fs-2 mb-2">✨</div>
              <h6 className="fw-bold">Repair & Polishing</h6>
              <p className="small">
                Restore and refresh your furniture with care.
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-6 col-lg-2"data-aos="flip-left">
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div className="fs-2 mb-2">📞</div>
              <h6 className="fw-bold">After-Sales Support</h6>
              <p className="small">
                Warranty support and product care assistance.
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

export default product;