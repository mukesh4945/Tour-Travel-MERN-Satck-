import React from 'react'
import Navbar from './Navbar'
import FloatingButtons from './FloatingButtons'
import './Hero.css'
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Quote from './Quote.jsx';

const Hero = () => {
    const navigate = useNavigate();
    return (
        
        <>

            <Navbar />
            <div className="home-container">
                <FloatingButtons />
                <div className="hero">
                    <div className="hero-left">
                        <p className="tag">✈ WELCOME TO TOURDEN</p>

                        <h1>
                            Heaven on Earth Awaits You –  <br /> Kashmir Calling!
                        </h1>

                        <p className="desc">Discover the true essence of Kashmir,Premium stays, 
                            scenic views & smooth journeys-Travel beyond expectations.</p>

                        <div className="hero-buttons">
                           <Link to="/destinations">
  <button className="explore-btn">Explore Destinations →</button>
</Link>

                            <div className="call-box">
                                <span>📞</span>
                                <div>
                                    <p>Call Us</p>
                                    <h4>+91 7070797474</h4>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hero-right">
                      <div className="hero-right">

  <div className="card card1">
    <div className="card-overlay">
      <h3>Kashmir Package Rs.12999</h3>
      <p>Kashmir Package Rs.12999
Turn Your Travel Dreams into Kashmir Memories</p>
      <span>Discover More →</span>
    </div>
  </div>

  <div className="card card2">
    <div className="card-overlay">
      <h3>Exciting Deals</h3>
      <p>Get the Best Deeals for your Dream Destination</p>
      <span>Contactus Now→</span>
    </div>
  </div>

</div>
                    </div>
                </div>
            </div>
              <Quote />
        </>
    )
}

export default Hero