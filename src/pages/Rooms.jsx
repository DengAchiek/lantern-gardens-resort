import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './Rooms.css'

const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    specialRequests: ''
  })
  const [formErrors, setFormErrors] = useState({})
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  const rooms = [
    {
      id: 1,
      name: "Deluxe Room",
      description: "Spacious room with garden view, perfect for couples or solo travelers seeking comfort and tranquility.",
      price: 180,
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      features: ["King Size Bed", "Garden View", "Free WiFi"]
    },
    {
      id: 2,
      name: "Executive Suite",
      description: "Luxurious suite with separate living area, ideal for business travelers or extended stays.",
      price: 280,
      image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      features: ["King Size Bed", "Mountain View", "Living Area", "Work Desk"]
    },
    {
      id: 3,
      name: "Presidential Suite",
      description: "Our most luxurious accommodation with panoramic views, private balcony, and premium amenities.",
      price: 450,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      features: ["Super King Bed", "Panoramic View", "Private Balcony", "Jacuzzi"]
    }
  ]

  const validateForm = () => {
    const errors = {}
    
    if (!bookingForm.name.trim()) {
      errors.name = 'Full name is required'
    } else if (bookingForm.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters'
    }
    
    if (!bookingForm.email.trim()) {
      errors.email = 'Email address is required'
    } else if (!/\S+@\S+\.\S+/.test(bookingForm.email)) {
      errors.email = 'Please enter a valid email address'
    }
    
    if (!bookingForm.phone.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(bookingForm.phone.replace(/[\s\-\(\)]/g, ''))) {
      errors.phone = 'Please enter a valid phone number'
    }
    
    if (!bookingForm.checkIn) {
      errors.checkIn = 'Check-in date is required'
    } else {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const checkInDate = new Date(bookingForm.checkIn)
      if (checkInDate < today) {
        errors.checkIn = 'Check-in date cannot be in the past'
      }
    }
    
    if (!bookingForm.checkOut) {
      errors.checkOut = 'Check-out date is required'
    } else if (bookingForm.checkIn) {
      const checkInDate = new Date(bookingForm.checkIn)
      const checkOutDate = new Date(bookingForm.checkOut)
      if (checkOutDate <= checkInDate) {
        errors.checkOut = 'Check-out date must be after check-in date'
      }
    }
    
    if (!bookingForm.guests) {
      errors.guests = 'Number of guests is required'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleBookNow = (room) => {
    setSelectedRoom(room)
    setIsBookingModalOpen(true)
    setBookingSuccess(false)
    setFormErrors({})
    setBookingForm({
      name: '',
      email: '',
      phone: '',
      checkIn: '',
      checkOut: '',
      guests: '2',
      specialRequests: ''
    })
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const sendBookingEmail = async (room, formData) => {
    // EmailJS configuration
    const serviceID = 'YOUR_SERVICE_ID' // Replace with your EmailJS service ID
    const templateID = 'YOUR_TEMPLATE_ID' // Replace with your EmailJS template ID
    const publicKey = 'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key

    const templateParams = {
      to_email: 'admin@lanterngardens.com', // Admin email address
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      room_type: room.name,
      room_price: room.price,
      check_in: formData.checkIn,
      check_out: formData.checkOut,
      guests: formData.guests,
      special_requests: formData.specialRequests,
      total_amount: calculateTotal(),
      nights: getNightsCount(),
      booking_date: new Date().toLocaleDateString(),
      subject: `New Booking Request - ${room.name}`
    }

    try {
      const response = await emailjs.send(serviceID, templateID, templateParams, publicKey)
      return response
    } catch (error) {
      console.error('Email sending failed:', error)
      throw new Error('Failed to send booking confirmation')
    }
  }

  const handleSubmitBooking = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      const firstErrorField = document.querySelector('.error-message')
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }
    
    setIsSubmitting(true)

    try {
      // Send email using EmailJS
      await sendBookingEmail(selectedRoom, bookingForm)
      
      // Show success message
      setBookingSuccess(true)
      
      // Reset form and close modal after delay
      setTimeout(() => {
        setIsBookingModalOpen(false)
        setSelectedRoom(null)
        setBookingSuccess(false)
        setFormErrors({})
      }, 5000) // Increased delay to show success message longer
      
    } catch (error) {
      console.error('Booking failed:', error)
      alert('Booking failed. Please try again or contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const closeModal = () => {
    setIsBookingModalOpen(false)
    setSelectedRoom(null)
    setBookingSuccess(false)
    setFormErrors({})
  }

  const calculateTotal = () => {
    if (!selectedRoom || !bookingForm.checkIn || !bookingForm.checkOut) return 0
    
    const checkIn = new Date(bookingForm.checkIn)
    const checkOut = new Date(bookingForm.checkOut)
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
    
    return nights > 0 ? nights * selectedRoom.price : 0
  }

  const getNightsCount = () => {
    if (!bookingForm.checkIn || !bookingForm.checkOut) return 0
    const checkIn = new Date(bookingForm.checkIn)
    const checkOut = new Date(bookingForm.checkOut)
    return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
  }

  return (
    <div className="rooms-page">
      <section className="page-hero">
        <div className="container">
          <h1>Our Accommodations</h1>
          <p>Discover our range of luxurious rooms and suites designed for ultimate comfort</p>
        </div>
      </section>

      <section className="page-content">
        <div className="container">
          <div className="section-title">
            <h2>Luxury Rooms & Suites</h2>
            <p>Each accommodation is thoughtfully designed to provide the perfect blend of comfort and elegance</p>
          </div>
          
          <div className="rooms-grid">
            {rooms.map(room => (
              <div key={room.id} className="room-card">
                <div className="room-img">
                  <img src={room.image} alt={room.name} />
                </div>
                <div className="room-content">
                  <h3>{room.name}</h3>
                  <p>{room.description}</p>
                  <div className="room-features">
                    {room.features.map((feature, index) => (
                      <span key={index} className="room-feature">{feature}</span>
                    ))}
                  </div>
                  <div className="room-price">${room.price} / night</div>
                  <button 
                    className="btn btn-outline"
                    onClick={() => handleBookNow(room)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {isBookingModalOpen && selectedRoom && (
        <div className="modal-overlay active" onClick={closeModal}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>&times;</button>
            
            <div className="booking-modal-header">
              <h2>Book Your Stay</h2>
            </div>
            
            <div className="booking-modal-content">
              {bookingSuccess ? (
                <div className="booking-success-card">
                  <div className="success-icon-card">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <h3>Booking Request Sent Successfully!</h3>
                  <p>Thank you for your booking request. We have received your details and will contact you shortly to confirm your reservation.</p>
                  <div className="success-details">
                    <p><strong>Room:</strong> {selectedRoom.name}</p>
                    <p><strong>Guest:</strong> {bookingForm.name}</p>
                    <p><strong>Email:</strong> {bookingForm.email}</p>
                    <p><strong>Phone:</strong> {bookingForm.phone}</p>
                    <p><strong>Dates:</strong> {bookingForm.checkIn} to {bookingForm.checkOut}</p>
                    <p><strong>Guests:</strong> {bookingForm.guests}</p>
                    <p><strong>Total:</strong> ${calculateTotal()} for {getNightsCount()} nights</p>
                  </div>
                  <p>A confirmation email has been sent to our admin team. You will receive a response within 24 hours.</p>
                  <button className="success-btn" onClick={closeModal}>
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="room-summary-card">
                    <div className="room-summary-content">
                      <img src={selectedRoom.image} alt={selectedRoom.name} className="room-summary-img" />
                      <div className="room-summary-details">
                        <h4>{selectedRoom.name}</h4>
                        <div className="room-summary-price">${selectedRoom.price} / night</div>
                        <div className="room-features-tags">
                          {selectedRoom.features.map((feature, index) => (
                            <span key={index} className="room-feature-tag">{feature}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <form className="booking-form-card" onSubmit={handleSubmitBooking} noValidate>
                    <div className="form-section">
                      <div className="form-section-title">
                        <i className="fas fa-user"></i>
                        Personal Information
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="name">Full Name *</label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={bookingForm.name}
                            onChange={handleInputChange}
                            placeholder="Your full name"
                            required
                            className={formErrors.name ? 'input-error' : ''}
                          />
                          {formErrors.name && (
                            <div className="error-message">
                              <i className="fas fa-exclamation-circle"></i>
                              {formErrors.name}
                            </div>
                          )}
                        </div>
                        <div className="form-group">
                          <label htmlFor="email">Email Address *</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={bookingForm.email}
                            onChange={handleInputChange}
                            placeholder="Your email address"
                            required
                            className={formErrors.email ? 'input-error' : ''}
                          />
                          {formErrors.email && (
                            <div className="error-message">
                              <i className="fas fa-exclamation-circle"></i>
                              {formErrors.email}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="phone">Phone Number *</label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={bookingForm.phone}
                            onChange={handleInputChange}
                            placeholder="Your phone number"
                            required
                            className={formErrors.phone ? 'input-error' : ''}
                          />
                          {formErrors.phone && (
                            <div className="error-message">
                              <i className="fas fa-exclamation-circle"></i>
                              {formErrors.phone}
                            </div>
                          )}
                        </div>
                        <div className="form-group">
                          <label htmlFor="guests">Number of Guests *</label>
                          <select
                            id="guests"
                            name="guests"
                            value={bookingForm.guests}
                            onChange={handleInputChange}
                            required
                            className={formErrors.guests ? 'input-error' : ''}
                          >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5+">5+ Guests</option>
                          </select>
                          {formErrors.guests && (
                            <div className="error-message">
                              <i className="fas fa-exclamation-circle"></i>
                              {formErrors.guests}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="form-section">
                      <div className="form-section-title">
                        <i className="fas fa-calendar-alt"></i>
                        Booking Details
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="checkIn">Check-in Date *</label>
                          <input
                            type="date"
                            id="checkIn"
                            name="checkIn"
                            value={bookingForm.checkIn}
                            onChange={handleInputChange}
                            min={new Date().toISOString().split('T')[0]}
                            required
                            className={formErrors.checkIn ? 'input-error' : ''}
                          />
                          {formErrors.checkIn && (
                            <div className="error-message">
                              <i className="fas fa-exclamation-circle"></i>
                              {formErrors.checkIn}
                            </div>
                          )}
                        </div>
                        <div className="form-group">
                          <label htmlFor="checkOut">Check-out Date *</label>
                          <input
                            type="date"
                            id="checkOut"
                            name="checkOut"
                            value={bookingForm.checkOut}
                            onChange={handleInputChange}
                            min={bookingForm.checkIn || new Date().toISOString().split('T')[0]}
                            required
                            className={formErrors.checkOut ? 'input-error' : ''}
                          />
                          {formErrors.checkOut && (
                            <div className="error-message">
                              <i className="fas fa-exclamation-circle"></i>
                              {formErrors.checkOut}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="specialRequests">Special Requests</label>
                        <textarea
                          id="specialRequests"
                          name="specialRequests"
                          value={bookingForm.specialRequests}
                          onChange={handleInputChange}
                          placeholder="Any special requests or requirements..."
                          rows="3"
                        ></textarea>
                      </div>
                    </div>

                    {bookingForm.checkIn && bookingForm.checkOut && calculateTotal() > 0 && (
                      <div className="booking-total-card">
                        <h4>Estimated Total: ${calculateTotal()}</h4>
                        <p>For {getNightsCount()} nights</p>
                      </div>
                    )}

                    <button 
                      type="submit" 
                      className="booking-submit-card"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fas fa-spinner fa-spin"></i> Processing...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane"></i> Submit Booking Request
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Rooms