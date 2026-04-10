import "./Gallery.css";
import { useEffect } from "react";

const Gallery = () => {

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
    <section className="gallery">

      {/* HEADER */}
      <div className="gallery-header reveal reveal-left">

        <div>
          <p className="tag">GALLERY</p>
          <h1>View Our Popular Galleries</h1>
        </div>

        <button className="view-btn reveal reveal-right">
          View More Gallery →
        </button>

      </div>

      {/* GRID */}
      <div className="gallery-grid">

        <div className="card reveal reveal-zoom">
          <img src="pgp1.jpg" />
          <div className="overlay">
            <h3>lake Srinagar</h3>
            <p>India Kashmir Travel floating market dal lake Srinagar</p>
          </div>
        </div>

        <div className="card reveal reveal-left">
          <img src="pgp2.jpg" />
          <div className="overlay">
            <h3>Beach Tours</h3>
            <p>Relax & enjoy beach vibes</p>
          </div>
        </div>

        <div className="card reveal reveal-right">
          <img src="pgp3.jpg" />
          <div className="overlay">
            <h3>Adventure</h3>
            <p>Thrilling experiences await</p>
          </div>
        </div>

        <div className="card reveal reveal-zoom">
           <img src="pgp4.jpg" />
          <div className="overlay">
            <h3>City Tours</h3>
            <p>Discover urban beauty</p>
          </div>
        </div>

        <div className="card reveal reveal-left">
          <img src="pgp8.jpg" />
          <div className="overlay">
            <h3>lake Srinagar</h3>
            <p>India Kashmir Travel floating market dal lake Srinagar</p>
          </div>
        </div>

        <div className="card reveal reveal-right">
           <img src="pgp6.jpg" />
          <div className="overlay">
            <h3>srinagar</h3>
            <p>Beautiful dal lake at srinagar with house boats and shikara</p>
          </div>
        </div>

        <div className="card reveal reveal-zoom">
           <img src="pgp7.jpg" />
          <div className="overlay">
            <h3>flowers </h3>
            <p>Boat selling flowers around Lake Dal, Srinagar.</p>
          </div>
        </div>

        <div className="card reveal reveal-left">
           <img src="pgp9.jpg" />
          <div className="overlay">
            <h3>Travel Life</h3>
            <p>Gandola Cable car in Gulmarg</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Gallery;