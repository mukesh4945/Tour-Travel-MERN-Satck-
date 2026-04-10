import "./FloatingButtons.css";

const FloatingButtons = () => {
  return (
    <div className="floating">
      {/* CALL BUTTON */}
      <a href="tel:+91070797474" className="call">
        📞
      </a>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/7070797474"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp"
      >
        💬
      </a>
    </div>
  );
};

export default FloatingButtons;