import { useState,useEffect} from "react";
import "./Subscribe.css";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter email");
      return;
    }

    // 👉 For now frontend simulation
    console.log("Email sent:", email);
    setMessage("Subscribed Successfully ✅");
    setEmail("");
  };

  useEffect(() => {
  const elements = document.querySelectorAll(".fade-left, .fade-right");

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
    <section className="subscribe">

      <div className="subscribe-container">

        {/* LEFT IMAGE */}
        <div className="subscribe-left subscribe-left fade-left"></div>

        {/* RIGHT CONTENT */}
        <div className="subscribe-right fade-right">

          <h2>Making Your Every Trip Memorable.</h2>
          <p className="message">{message}</p>

          {/* CONTACT */}
          <div className="contact-info">
            <div>
              <h4>📞 Call Us</h4>
              <p>+91 7070797474</p>
            </div>

            <div>
              <h4>📧 Email</h4>
              <p>feroz.travelconekt@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;