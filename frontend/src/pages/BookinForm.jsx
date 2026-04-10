import React, { useState } from "react";
import { useLocation } from "react-router-dom";   // ✅ ADDED
import "./BookinForm.css";

const BookinForm = () => {
  const location = useLocation();   // ✅ ADDED
  const placeData = location.state?.place || location.state; // ✅ ADDED

  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: 1,
    paymentMethod: "UPI",
    place: placeData?.name ,
     price: placeData?.price  // ✅ ADDED
  });

  const handleBookNow = () => setIsFlipped(true);
  const handleClose = () => setIsFlipped(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "travelers" ? parseInt(value) : value,
    });
  };

  const handlePayment = (method) => {
    setFormData({ ...formData, paymentMethod: method });
  };

  // ✅ Final Submit Function (UPDATED FOR PDF)
  const handleSubmit = async () => {

  if (!placeData) {
    alert("Please select place first!");
    return;
  }

  if (!formData.name || !formData.email || !formData.phone || !formData.travelDate) {
    alert("Please fill all required fields!");
    return;
  }

  setLoading(true);

  try {
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      travelDate: formData.travelDate,
      travelers: formData.travelers,
      totalAmount: Number(String(placeData?.price).replace(/,/g, "")),   // ✅ FIXED
      paymentMethod: formData.paymentMethod,
      place: placeData?.name           // ✅ FIXED
    };

    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Server error");

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "booking.pdf";
    link.click();

    alert("Booking Successful 🎉");

  } catch (error) {
    console.error(error);
    alert("Server Error!");
  } finally {
    setLoading(false);
  }
};

  return (
  <div className={`trip-card ${isFlipped ? "flipped" : ""}`}>

    {/* FRONT SIDE */}
    <div className="card-front">
      <div className="trip-image">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Trip"
        />
      </div>

      <div className="trip-details">
        {/* ✅ NAME */}
        <h3>{placeData?.name}</h3>

        {/* ✅ DURATION */}
        <p className="duration">{placeData?.duration}</p>

        <div className="price-row">
          {/* ❌ WRONG → duration */}
          {/* ✅ FIXED → price */}
          <p>
            <span className="price">₹{placeData?.price}</span>
          </p>

          <button className="book-btn" onClick={handleBookNow}>
            Book Now
          </button>
        </div>
      </div>
    </div>

    {/* BACK SIDE */}
    <div className="card-back">
      <div className="back-header">
        <h3>Book Your {placeData?.name}</h3>
        <button className="close-btn" onClick={handleClose}>
          ✕
        </button>
      </div>

      <div className="booking-form">
        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Travel Date</label>
          <input
            type="date"
            name="travelDate"
            value={formData.travelDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Number of Travelers</label>
          <select
            name="travelers"
            value={formData.travelers}
            onChange={handleChange}
          >
            <option value="1">1 Person</option>
            <option value="2">2 Persons</option>
            <option value="3">3 Persons</option>
            <option value="4">4 Persons</option>
          </select>
        </div>

        {/* Payment */}
        <div className="payment-section">
          <h4>Payment Details</h4>

          <div className="price-summary">
            <span>Total Amount</span>

            {/* ✅ FIXED DYNAMIC PRICE */}
            <span className="total-price">₹{placeData?.price}</span>
          </div>

          <div className="payment-options">
            <button
              className={`payment-btn ${formData.paymentMethod === "UPI" ? "active" : ""}`}
              onClick={() => handlePayment("UPI")}
            >
              UPI
            </button>
            <button
              className={`payment-btn ${formData.paymentMethod === "Card" ? "active" : ""}`}
              onClick={() => handlePayment("Card")}
            >
              Card
            </button>
            <button
              className={`payment-btn ${formData.paymentMethod === "NetBanking" ? "active" : ""}`}
              onClick={() => handlePayment("NetBanking")}
            >
              Net Banking
            </button>
          </div>

          {/* ✅ BUTTON PRICE FIX */}
          <button
            className="pay-now-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : `Pay ₹${placeData?.price} Now`}
          </button>
        </div>
      </div>
    </div>
  </div>
);
};

export default BookinForm;