import { useState, useEffect } from 'react'
import Carousel from '../components/Carousel'
import './Home.css'

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>The Lantern Gardens Resort</h1>
          <p>Discover comfort and relaxation at our luxurious getaway offering stunning views, exceptional amenities, and unforgettable experiences in a tranquil, serene setting.</p>
          <div className="hero-btns">
            <button 
              className="btn"
              onClick={() => setCurrentPage('Rooms')}
            >
              Explore Rooms
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => setCurrentPage('Contact')}
            >
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Lantern Gardens</h2>
            <p>Experience the perfect blend of luxury, comfort, and natural beauty</p>
          </div>
          <div className="featured-container">
            <div className="featured-item">
              <div className="featured-icon">
                <i className="fas fa-crown"></i>
              </div>
              <h3>Luxury Accommodations</h3>
              <p>Elegantly designed rooms and suites with premium amenities and breathtaking views.</p>
            </div>
            <div className="featured-item">
              <div className="featured-icon">
                <i className="fas fa-utensils"></i>
              </div>
              <h3>Exquisite Dining</h3>
              <p>Culinary masterpieces crafted by expert chefs using locally sourced ingredients.</p>
            </div>
            <div className="featured-item">
              <div className="featured-icon">
                <i className="fas fa-spa"></i>
              </div>
              <h3>Spa & Wellness</h3>
              <p>Rejuvenate your mind and body with our holistic treatments and wellness facilities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className="cards-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Exclusive Offerings</h2>
            <p>Experience luxury and comfort with our premium accommodations and world-class facilities</p>
          </div>
          <div className="cards-container">
            <div className="card">
              <div className="card-img">
                <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Luxury Rooms" />
              </div>
              <div className="card-content">
                <h3>Luxury Accommodations</h3>
                <p>Indulge in our elegantly designed rooms and suites, each offering breathtaking views and premium amenities for ultimate comfort.</p>
                <a href="#rooms" className="card-link">
                  Discover More <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
            <div className="card">
              <div className="card-img">
                <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Dining Experience" />
              </div>
              <div className="card-content">
                <h3>Exquisite Dining</h3>
                <p>Savor culinary masterpieces crafted by our expert chefs using locally sourced ingredients and international flavors.</p>
                <a href="#facilities" className="card-link">
                  View Menus <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
            <div className="card">
              <div className="card-img">
                <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Spa & Wellness" />
              </div>
              <div className="card-content">
                <h3>Spa & Wellness</h3>
                <p>Rejuvenate your mind, body, and soul with our holistic treatments and state-of-the-art wellness facilities.</p>
                <a href="#facilities" className="card-link">
                  Explore Services <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <Carousel />

      {/* Booking Section */}
      <section className="booking-section">
        <div className="container">
          <div className="section-title">
            <h2>Ready for Your Getaway?</h2>
            <p>Book your stay at Lantern Gardens and experience luxury like never before</p>
          </div>
          <div className="booking-form">
            <form>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="check-in">Check In</label>
                  <input type="date" id="check-in" required />
                </div>
                <div className="form-group">
                  <label htmlFor="check-out">Check Out</label>
                  <input type="date" id="check-out" required />
                </div>
                <div className="form-group">
                  <label htmlFor="guests">Guests</label>
                  <select id="guests" required>
                    <option value="1">1 Guest</option>
                    <option value="2" selected>2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn">Check Availability</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home