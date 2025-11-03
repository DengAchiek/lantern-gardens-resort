import { useState } from 'react'
import './Header.css';

const Header = ({ currentPage, setCurrentPage, openAuthModal }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleNavClick = (page) => {
    setCurrentPage(page)
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className="header">
      <div className="container nav-container">
        <div className="logo">
          <img 
            src="/TLG Browser Image.png" 
            alt="Lantern Gardens Logo" 
            className="logo-img" 
          />
          <div className="logo-text">
            <span className="logo-main">Lantern</span>
            <span className="logo-accent">Gardens</span>
          </div>
        </div>
        
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          <i className="fas fa-bars"></i>
        </button>
        
        <nav className={isMobileMenuOpen ? 'active' : ''}>
          <ul>
            <li>
              <a 
                href="#" 
                className={currentPage === 'home' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); handleNavClick('home') }}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className={currentPage === 'rooms' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); handleNavClick('rooms') }}
              >
                Rooms
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className={currentPage === 'facilities' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); handleNavClick('facilities') }}
              >
                Facilities
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className={currentPage === 'contact' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); handleNavClick('contact') }}
              >
                Contact Us
              </a>
            </li>
          </ul>
          
          
        </nav>
      </div>
    </header>
  )
}

export default Header