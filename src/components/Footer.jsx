import './Footer.css'

const Footer = ({ setCurrentPage }) => {
  const handleNavClick = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>The Lantern Gardens</h3>
            <p>Discover comfort and relaxation at our luxurious getaway offering stunning views, exceptional amenities, and unforgettable experiences.</p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home') }}>
                  <i className="fas fa-chevron-right"></i> Home
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('rooms') }}>
                  <i className="fas fa-chevron-right"></i> Rooms & Suites
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('facilities') }}>
                  <i className="fas fa-chevron-right"></i> Facilities
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('contact') }}>
                  <i className="fas fa-chevron-right"></i> Contact Us
                </a>
              </li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <span>Oloirien, Kenya</span>
              </li>
              <li>
                <i className="fas fa-phone"></i>
                <span>+254 712 345 678</span>
              </li>
              <li>
                <i className="fas fa-envelope"></i>
                <span>info@lanterngardens.com</span>
              </li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Newsletter</h3>
            <p>Subscribe to our newsletter for the latest updates and exclusive offers.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" required />
              <button type="submit" className="btn">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2023 The Lantern Gardens Resort. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer