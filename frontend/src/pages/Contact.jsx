import React, { useState } from "react";
import "./Contact.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!form.name || !form.email || !form.phone || !form.message) {
      setStatus({ type: "error", message: "Please fill all fields!" });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({
          type: "success",
          message: "✅ Message sent successfully! We will contact you soon.",
        });

        // ✅ Reset form
        setForm({
          name: "",
          phone: "",
          email: "",
          message: "",
        });

      } else {
        setStatus({
          type: "error",
          message: data.message || "Something went wrong ❌",
        });
      }

    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        message: "Server error! Backend check karo ❌",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="contact-hero">
        <div className="overlay">
          <h1>Contact Us</h1>
          <p>Home / Contact</p>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="contact-cards">
        <div className="card">
          <div className="icon">📞</div>
          <h3>Phone</h3>
          <p>+91 9876543210</p>
        </div>

        <div className="card">
          <div className="icon">📧</div>
          <h3>Email Address</h3>
          <p>tourden@example.com</p>
        </div>

        <div className="card">
          <div className="icon">📍</div>
          <h3>Our Address</h3>
          <p>India</p>
        </div>
      </section>

      {/* MAP + FORM */}
      <section className="contact-main">
        
        {/* MAP */}
        <div className="map">
          <iframe
            src="https://maps.google.com/maps?q=Surat,Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed"
            title="map"
            allowFullScreen
          ></iframe>
        </div>

        {/* FORM */}
        <div className="form-box">
          <h2>Send Us A Message</h2>
          <p>We will get back to you soon.</p>

          {status.message && (
            <div className={`status-message ${status.type}`}>
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message →"}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;