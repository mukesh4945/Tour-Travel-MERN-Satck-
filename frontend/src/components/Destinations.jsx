import React from 'react';
import "./Destinations.css";

const Destinations = () => {
  return (
    <section className="destinations">
      <h2 className="section-title">Top Destinations</h2>

      <div className="dest-track-container">
        <div className="dest-track">

          {/* Card 1 */}
          <div className="dest-card">
            <img src="/pic6.jpg" alt="Kashmir" />
            <div className="overlay">
              <h3>Kashmir</h3>
              <p>Heaven on Earth</p>
              <button>Explore</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="dest-card">
            <img src="/pic7.jpg" alt="Bali" />
            <div className="overlay">
              <h3>Bali</h3>
              <p>Island of Gods</p>
              <button>Explore</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="dest-card">
            <img src="/pic10.jpg" alt="Dubai" />
            <div className="overlay">
              <h3>Dubai</h3>
              <p>City of Luxury</p>
              <button>Explore</button>
            </div>
          </div>

          {/* Card 4 */}
          <div className="dest-card">
            <img src="/pic9.jpg" alt="Switzerland" />
            <div className="overlay">
              <h3>Switzerland</h3>
              <p>Alpine Paradise</p>
              <button>Explore</button>
            </div>
          </div>

          {/* Duplicate for smooth infinite loop */}
          <div className="dest-card">
            <img src="/pic6.jpg" alt="Kashmir" />
            <div className="overlay">
              <h3>Kashmir</h3>
              <p>Heaven on Earth</p>
              <button>Explore</button>
            </div>
          </div>

          <div className="dest-card">
            <img src="/pic7.jpg" alt="Bali" />
            <div className="overlay">
              <h3>Bali</h3>
              <p>Island of Gods</p>
              <button>Explore</button>
            </div>
          </div>

          <div className="dest-card">
            <img src="/pic10.jpg" alt="Dubai" />
            <div className="overlay">
              <h3>Dubai</h3>
              <p>City of Luxury</p>
              <button>Explore</button>
            </div>
          </div>

          <div className="dest-card">
            <img src="/pic9.jpg" alt="Switzerland" />
            <div className="overlay">
              <h3>Switzerland</h3>
              <p>Alpine Paradise</p>
              <button>Explore</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Destinations;