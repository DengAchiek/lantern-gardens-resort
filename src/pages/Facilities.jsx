import HeroCarousel from '../components/HeroCarousel'
import './Facilities.css'

const Facilities = () => {
  const facilities = [
    {
      icon: "fas fa-utensils",
      title: "Fine Dining",
      description: "Experience culinary excellence at our award-winning restaurants with locally sourced ingredients and international cuisine."
    },
    {
      icon: "fas fa-spa",
      title: "Spa & Wellness",
      description: "Rejuvenate your mind and body with our holistic treatments, sauna, steam room, and professional therapists."
    },
    {
      icon: "fas fa-swimming-pool",
      title: "Infinity Pool",
      description: "Relax in our stunning infinity pool with panoramic views of the surrounding landscape and mountains."
    },
    {
      icon: "fas fa-dumbbell",
      title: "Fitness Center",
      description: "Stay active during your stay with our state-of-the-art gym equipment and personal training sessions."
    },
    {
      icon: "fas fa-concierge-bell",
      title: "Concierge Service",
      description: "Our dedicated concierge team is available 24/7 to assist with any requests and enhance your stay."
    },
    {
      icon: "fas fa-wifi",
      title: "High-Speed WiFi",
      description: "Stay connected with complimentary high-speed internet access throughout the resort."
    }
  ]

  return (
    <div className="facilities-page">
      {/* Use Hero Carousel instead of page-hero */}
      <HeroCarousel />

      <section className="page-content">
        <div className="container">
          <div className="section-title">
            <h2>Our Premium Facilities</h2>
            <p>From dining to wellness, we offer everything you need for a perfect stay</p>
          </div>
          
          <div className="facilities-grid">
            {facilities.map((facility, index) => (
              <div key={index} className="facility-card">
                <div className="facility-icon">
                  <i className={facility.icon}></i>
                </div>
                <h3>{facility.title}</h3>
                <p>{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Facilities