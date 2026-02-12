import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image15 from '../assets/images/about.jpg';
import image16 from '../assets/images/about2.jpg';


function About() {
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

      <h2 className="text-center fw-bold mb-4 mt-2">About</h2>
<div class="container my-5">
  <div class="row align-items-center g-4">

   
    <div class="col-md-6"data-aos="flip-up">
      <img 
        src={image15}
        class="img-fluid rounded-4 shadow" 
        alt="Lamp Lights About"/>
    </div>

   
    <div class="col-md-6">
      <h1 class="fw-bold">Best Furniture for Compact Homes</h1>
      <p class="text-muted">
        Welcome to EverWood Furniture Studio, where thoughtful design meets everyday comfort. We create furniture that brings warmth, balance, and beauty into your living spaces. Each piece is designed to fit modern homes while respecting classic craftsmanship. From cozy sofas to elegant dining sets, our collections are made for real life.
         We use durable materials, smooth finishes, and timeless styles. Turn your house into a home with furniture that truly belongs to you. 
      </p>
       <p>
      EverWood Furniture Studio was built on the belief that good furniture transforms daily life. We work closely with experienced craftsmen to create durable and stylish pieces. Our designs focus on comfort, space-saving solutions, and modern aesthetics. Every product goes through careful quality checks before reaching you. 
      We source reliable materials to ensure long-lasting performance. Our mission is to help you build a home filled with warmth and character.
      </p>

      <Link to="/Home" class="btn btn-success">Explore Our Collection</Link>
    </div>

  </div>
</div>
<section className="py-5">
      <div className="container-fluid">
        <div className="row align-items-center">
          
          
          <div className="col-12 col-md-6 px-5">
            <h1 className="fw-bold mb-3">Upgrade Your Home with Stylish Furniture</h1>
            <p className="mb-4 text-muted">
             Discover beautifully crafted furniture for living rooms, bedrooms, and dining spaces. 
              Built for comfort, durability, and everyday elegance.
            </p>
            <Link to="/Contact" class="btn btn-success">Contact us</Link>
          </div>

          <div className="col-10 col-md-4 p-0"data-aos="flip-up">
            <img
              src={image16}
              alt="Furniture"
              className="img-fluid w-100 h-100 object-fit-cover"
              style={{ maxHeight: "500px" }}
            />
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

export default About;