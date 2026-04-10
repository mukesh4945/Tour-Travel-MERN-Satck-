import React, { useEffect } from "react";
import "./Packages.css";
import { useNavigate } from "react-router-dom";

const Packages = () => {
  const navigate = useNavigate();

  const handleBook = (pkg) => {
    navigate("/booking", { state: pkg });
  };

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
    <section className="packages">
      <h2 className="section-title fade-in">Best Tour Packages</h2>

      <div className="package-grid">

        {/* MANALI */}
        <div className="package-card fade-in">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
            alt="Manali"
          />

          <div className="package-content">
            <h3>Manali Trip</h3>
            <p>5 Days / 4 Nights</p>

            <div className="package-bottom">
              <span className="price">₹12,999</span>

              <button
                onClick={() =>
                  handleBook({
                    name: "Manali Trip",
                    price: "12999",
                    duration: "5 Days / 4 Nights",
                  })
                }
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* GOA */}
        <div className="package-card fade-in">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Goa"
          />

          <div className="package-content">
            <h3>Goa Trip</h3>
            <p>3 Days / 2 Nights</p>

            <div className="package-bottom">
              <span className="price">₹8,999</span>

              <button
                onClick={() =>
                  handleBook({
                    name: "Goa Trip",
                    price: "8999",
                    duration: "3 Days / 2 Nights",
                  })
                }
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Packages;