import { useState, useEffect } from 'react'
import './Carousel.css'

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Serene Garden Landscapes",
      description: "Immerse yourself in our beautifully manicured gardens and tranquil water features"
    },
    {
      image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Infinity Pool with Panoramic Views",
      description: "Relax in our stunning infinity pool overlooking the picturesque landscape"
    },
    {
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      title: "Elegant Suite Interiors",
      description: "Experience luxury in our thoughtfully designed suites with premium amenities"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="carousel-section">
      <div className="container">
        <div className="section-header">
          <h2>Experience Our Resort</h2>
          <p>Take a visual journey through our stunning property and discover what makes The Lantern Gardens truly special</p>
        </div>
        <div className="carousel-container">
          <div 
            className="carousel-slides"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div key={index} className="carousel-slide">
                <div className="slide-image">
                  <img src={slide.image} alt={slide.title} />
                  <div className="image-overlay"></div>
                </div>
                <div className="carousel-content">
                  <div className="content-wrapper">
                    <h3>{slide.title}</h3>
                    <p>{slide.description}</p>
                    <div className="slide-indicator">
                      <span className="current-slide">0{index + 1}</span>
                      <span className="divider">/</span>
                      <span className="total-slides">0{slides.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="carousel-controls">
            <button className="carousel-nav carousel-prev" onClick={prevSlide}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="carousel-nav carousel-next" onClick={nextSlide}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
          
          <div className="carousel-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Carousel