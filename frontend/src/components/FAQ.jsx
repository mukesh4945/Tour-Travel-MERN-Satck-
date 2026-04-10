import { useState, useEffect } from "react";
import "./FAQ.css";

const FAQ = () => {
  const [active, setActive] = useState(0);

  const faqs = [
    {
      question: "Do You Offer Customized Tour Packages?",
      answer: "Yes, we provide fully customized travel packages."
    },
    {
      question: "What Payment Methods Do You Accept?",
      answer: "We accept UPI, Cards, Net Banking."
    },
    {
      question: "Are Flight Tickets Included In The Tour Price?",
      answer: "Depends on package. Some include flights."
    },
    {
      question: "What Is Your Cancellation Policy?",
      answer: "Free cancellation up to 48 hours."
    },
    {
      question: "How Do I Book A Tour?",
      answer: "You can book directly from our website."
    }
  ];

  const toggle = (index) => {
    setActive(active === index ? null : index);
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
    <section className="faq">

      <p className="tag fade-in">FAQ'S</p>
      <h1 className="fade-in">Answers To Your Travel Questions</h1>

      <div className="faq-container">

        {/* LEFT IMAGE */}
        <div className="faq-left fade-in">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />

          <div className="faq-overlay">
            <h3>Do You Have Any Question?</h3>
            <p>Feel free to ask anything</p>
            <button>Contact Us →</button>
          </div>
        </div>

        {/* RIGHT FAQ */}
        <div className="faq-right">
          {faqs.map((item, index) => (
            <div
              key={index}
              className={`faq-item fade-in ${active === index ? "active" : ""}`}
            >
              <div className="faq-question" onClick={() => toggle(index)}>
                <h4>{item.question}</h4>
                <span>{active === index ? "−" : "+"}</span>
              </div>

              <div
                className="faq-answer-wrapper"
                style={{
                  maxHeight: active === index ? "200px" : "0px",
                }}
              >
                <p className="faq-answer">{item.answer}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;