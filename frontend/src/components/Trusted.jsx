import "./Trusted.css";

const Trusted = () => {
  return (
    <section className="trusted">

      <div className="trusted-container">

        {/* LEFT */}
        <div className="trusted-left">
          <p className="tag">TRAVEL BY</p>

          <h1>
           Domestic <br />Flights
          </h1>

          <p className="desc">
            e help in Flight Bookings with best Rates - Making your trip more memorable.
          </p>
        </div>

        {/* RIGHT LOGOS */}
        <div className="trusted-right">
  <div className="logo-track">

    {/* ORIGINAL */}
   <div className="logo-track">

  {/* ORIGINAL */}
  <img src="https://cdn-icons-png.flaticon.com/512/619/619000.png" alt="flights" />
  <img src="/air1.png" />
  <img src="/air2.png" />
  <img src="/air3.png" />

  
  {/* DUPLICATE for smooth infinite loop */}
  <img src="https://cdn-icons-png.flaticon.com/512/619/619000.png" alt="flights" />
  <img src="/air1.png" />
  <img src="/air2.png" />
  <img src="/air3.png" />

  
</div>

  </div>
</div>

      </div>

    </section>
  );
};

export default Trusted;