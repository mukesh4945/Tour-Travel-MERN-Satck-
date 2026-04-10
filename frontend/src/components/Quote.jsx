import "./Quote.css";

const Quote = () => {
  return (
    <div className="quote-section">
      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-number">20+</div>
          <div className="stat-label">Destinations</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10K</div>
          <div className="stat-label">Customers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">20K</div>
          <div className="stat-label">Dedicated Team</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">100+</div>
          <div className="stat-label">PDepartures</div>
        </div>
      </div>
    </div>
  );
};

export default Quote;