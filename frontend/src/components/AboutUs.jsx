import { useEffect } from "react";
import "./AboutUs.css";

const AboutUs = () => {

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <section className="about-us">

      <div className="about-header fade-in">
        <div className="about-tag">✈ ABOUT US</div>
      </div>

      <h2 className="about-title fade-in">Your Trusted Travel Partner for you</h2>

      <p className="about-subtitle fade-in">
        Your Trusted Travel Partner for you
        From seamless planning and quality stays to guided experiences
        across the breathtaking valleys, we ensure every moment of your trip is smooth, memorable, and truly special..
      </p>

      <div className="about-content">

        {/* LEFT */}
        <div className="about-left fade-in">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
            alt="Travel Destination" 
          />

          <div className="trusted-box fade-in">
            <h3>Your Trusted Travel Partner.</h3>
            <p>
              Our mission is to provide affordable, reliable, and high-quality travel services.
            </p>

            <div className="trusted-author">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Sunny" />
              <div className="author-info">
                <h4>Sunny Melon</h4>
                <p>Travel Planner</p>
              </div>
            </div>
          </div>

          <div className="rating fade-in">99</div>
        </div>

        {/* RIGHT */}
        <div className="about-right">

          <div className="info-card vision-card fade-in">
            <h3>🌟 Our Vision</h3>
            <p>Our vision is to turn every journey into a beautiful memory.</p>
          </div>

          <div className="info-card mission-card fade-in">
            <h3>🎯 Our Mission</h3>
            <p>Our mission is to make every trip stress-free and memorable.</p>
          </div>

          <div className="stats">
            <div className="stat-card fade-in">
              <div className="stat-icon">🏆</div>
              <div className="stat-number">20+</div>
              <div className="stat-label">Travel Experience</div>
            </div>

            <div className="stat-card fade-in">
              <div className="stat-icon">🌍</div>
              <div className="stat-number">50+</div>
              <div className="stat-label">Destinations Covered</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;