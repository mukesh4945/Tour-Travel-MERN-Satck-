import "./Testimonials.css";
import { useEffect } from "react";

const Testimonials = () => {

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
    <section className="testimonials">

      {/* HEADER */}
      <div className="testimonial-header">

        <div>
          <div className="testimonial-tag reveal reveal-left">
            ⭐ TESTIMONIALS
          </div>

          <h2 className="testimonial-title reveal reveal-right">
            Reviews From Real Tour And Travel.
          </h2>

          <p className="testimonial-subtitle reveal reveal-zoom">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="testimonial-right reveal reveal-right">
          <div className="avatars">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="user" />
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="user" />
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="user" />
            <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="user" />
          </div>

          <div className="stars">★★★★★</div>

          <button className="see-more-btn">
            See More →
          </button>
        </div>
      </div>

      {/* CARDS */}
      <div className="testimonial-grid">

        <div className="testimonial-card reveal reveal-left">
          <div className="quote-icon">“</div>
          <p>Best travel experience! Everything was perfectly managed.</p>

          <div className="testimonial-author">
            <img src="https://randomuser.me/api/portraits/men/86.jpg" alt="user" />
            <div className="author-info">
              <h4>Sk Samiul</h4>
              <p>Tour Coordinator</p>
            </div>
          </div>
        </div>

        <div className="testimonial-card reveal reveal-zoom">
          <div className="quote-icon">“</div>
          <p>Amazing service and support throughout the journey.</p>

          <div className="testimonial-author">
            <img src="https://randomuser.me/api/portraits/women/22.jpg" alt="user" />
            <div className="author-info">
              <h4>Ashikuzzaman</h4>
              <p>Traveler</p>
            </div>
          </div>
        </div>

        <div className="testimonial-card reveal reveal-right">
          <div className="quote-icon">“</div>
          <p>Highly recommended! Smooth and memorable trip.</p>

          <div className="testimonial-author">
            <img src="https://randomuser.me/api/portraits/men/67.jpg" alt="user" />
            <div className="author-info">
              <h4>David Johnson</h4>
              <p>Explorer</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;