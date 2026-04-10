import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";   // ✅ ADDED
import Navbar from "../components/Navbar";
import FloatingButtons from "../components/FloatingButtons";
import Footer from "../components/Footer";
import "./Kashmir.css";

const Kashmir = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();   // ✅ ADDED

  // ✅ NEW FUNCTION (Navigation + data pass)
  const handleBooking = (place) => {
    navigate("/booking", { state: { place } });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll Reveal Animation Logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    const animateElements = document.querySelectorAll(
      ".hero-content, .section-header, .destination-card, .feature-card"
    );

    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="kashmir-page">
      <Navbar />

      {/* Hero Section */}
      <section className="kashmir-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="badge">✨ Paradise on Earth</div>
          <h1 className="hero-title">
            Discover the <span>Magic of Kashmir</span>
          </h1>
          <p className="hero-desc">
            Snow-capped mountains, serene lakes, lush valleys, and unforgettable experiences await you.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn">Plan Your Trip Now</button>
            <button className="secondary-btn">Watch Video</button>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="destinations-section">
        <div className="section-header">
          <h2>Popular Destinations in Kashmir</h2>
          <p>Handpicked places that will take your breath away</p>
        </div>

        <div className="destinations-grid">
          {destinations.map((place, index) => (
            <div key={index} className="destination-card">
              <div className="card-image">
                <img src={place.image} alt={place.name} loading="lazy" />
                <div className="card-overlay">
                  <span className="price-tag">From ₹{place.price}</span>
                </div>
              </div>
              <div className="card-content">
                <h3>{place.name}</h3>
                <p className="location">{place.location}</p>
                <p className="description">{place.desc}</p>
                <p className="price">{place.price}</p>
                <p className="duration">{place.duration}</p>
                 
                {/* ✅ UPDATED BUTTON */}
                <button
                  className="book-now-btn"
                  onClick={() => handleBooking(place)}
                >
                  Book Now →
                </button>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Kashmir Section */}
      <section className="why-kashmir">
        <div className="section-header">
          <h2>Why Kashmir Should Be Your Next Destination</h2>
          <p>
            Experience the magic that makes Kashmir truly <strong>Paradise on Earth</strong>
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <FloatingButtons />
      <Footer/>
    </div>
  );
};

// Sample Data
const destinations = [
  {
    name: "Srinagar",
    location: "Lidder Valley",
    desc: "Perfect for adventure, trekking, and peaceful nature getaways.",
    image: "/Tour1.jpg",
    price: "14,999",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Gulmarg",
    location: "Meadows of Gold",
    desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
    image: "/Tour2.jpg",
    price: "13,799",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Pahalgam",
    location: "Lidder Valley",
    desc: "Perfect for adventure, trekking, and peaceful nature getaways.",
    image: "/Tour3.jpg",
    price: "14,999",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Sonamarg",
    location: "Meadows of Gold",
    desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
    image: "/Tour4.jpg",
    price: "13,799",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Yusmarg",
    location: "Meadows of Gold",
    desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
    image: "/Tour5.jpg",
    price: "13,799",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Kupwara",
    location: "Meadows of Gold",
    desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
    image: "/Tour6.jpg",
    price: "13,799",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Doodhpathri",
    location: "Meadows of Gold",
    desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
    image: "/Tour7.jpg",
    price: "13,799",
     duration: "4 Days / 3 Nights"
  },
  {
    name: "Pulwama",
    location: "Meadows of Gold",
    desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
    image: "/Tour8.jpg",
    price: "13,799",
     duration: "4 Days / 3 Nights"
  },
{
  name: "Anantnag",
  location: "Meadows of Gold",
  desc: "Stunning glaciers, meadows, and thrilling adventure sports.",
  image: "/Tour9.jpg",
  price: "13,799",
   duration: "4 Days / 3 Nights"
}
];

const features = [
  {
    icon: "🏔️",
    title: "Stunning Landscapes",
    text: "From snow-covered mountains to lush green valleys, Kashmir offers breathtaking views."
  },
  {
    icon: "🛶",
    title: "Houseboat Experience",
    text: "Enjoy luxury houseboats on Dal Lake."
  },
  {
    icon: "⛷️",
    title: "Adventure & Skiing",
    text: "Perfect for thrill seekers."
  },
  {
    icon: "🌸",
    title: "Tulip Gardens",
    text: "Asia’s largest tulip garden."
  }
];

export default Kashmir;