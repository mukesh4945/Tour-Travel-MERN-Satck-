import "./WhyChooseUs.css";
import { useEffect } from "react";

const WhyChooseUs = () => {

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <section className="why">
      <div className="why-container">

        {/* LEFT SIDE */}
        <div className="why-left">

          <img
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd"
            alt="travel"
            className="img img1 reveal reveal-left"
          />

          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
            alt="travel"
            className="img img2 reveal reveal-right"
          />

          <div className="experience reveal reveal-zoom">
            <h2>20+</h2>
            <p>Years experience</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="why-right">

          <p className="tag reveal reveal-left">WHY CHOOSE US</p>

          <h1 className="reveal reveal-right">
            Why Your Journey Is <br /> Safe With Us
          </h1>

          <p className="desc reveal reveal-zoom">
            We offer carefully crafted packages, reliable service, and complete customer support.
            Your comfort, trust, and unforgettable travel experience are always our top priority.
          </p>

          <div className="features">

            <div className="feature reveal reveal-left">
              <span>01</span>
              <div>
                <h3>Expert Travel Guidance</h3>
                <p>Travel with confidence, knowing every step is handled with care and expertise.</p>
              </div>
            </div>

            <div className="feature reveal reveal-right">
              <span>02</span>
              <div>
                <h3>Affordable & Flexible Packages</h3>
                <p>Enjoy affordable and flexible tour packages for every budget.</p>
              </div>
            </div>

            <div className="feature reveal reveal-left">
              <span>03</span>
              <div>
                <h3>24/7 Customer Support</h3>
                <p>Enjoy peace of mind with our 24/7 support throughout your journey.</p>
              </div>
            </div>

            <div className="feature reveal reveal-right">
              <span>04</span>
              <div>
                <h3>Seamless Travel Experience</h3>
                <p>Travel stress-free while we handle everything for you.</p>
              </div>
            </div>

            <div className="feature reveal reveal-zoom">
              <span>05</span>
              <div>
                <h3>Travel By</h3>
                <p>We help with flight bookings at the best rates.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;