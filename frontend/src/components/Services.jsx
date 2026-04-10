import { useEffect } from "react";
import "./Services.css";

const Services = () => {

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
    <section className="services">

      {/* LEFT SIDE */}
      <div className="services-left fade-in">
        <span className="tag">✈ SERVICES</span>

        <h2>Kashmir Exploring Best of Kashmir</h2>

        <p>Come here & Enjoy here</p>

        <button className="service-btn">
          See All Services →
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="services-right">

        <div className="service-card fade-in">
          <img src="/gp1.jpg" />
          <h3>Gulmarg</h3>
          <p>Experience the breathtaking beauty of Gulmarg...</p>
        </div>

        <div className="service-card fade-in">
          <img src="jp2.jpg" />
          <h3>Sonmarg</h3>
          <p>Discover the untouched beauty of Sonmarg...</p>
        </div>

        <div className="service-card fade-in">
          <img src="jp3.jpg" />
          <h3>Gondola ride</h3>
          <p>Experience the iconic Gulmarg Gondola...</p>
        </div>

        <div className="service-card fade-in">
          <img src="jp4.jpg" />
          <h3>Tulip Garden</h3>
          <p>Tulip Garden, Asia’s largest tulip garden...</p>
        </div>

      </div>
    </section>
  );
};

export default Services;