import React, { useEffect } from "react";
import "../styles/Contact.css";

export const Contact = ({ isOpen, onClose }) => {
  // Sayfa kaydırma kontrolü
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    // cleanup (bileşen kapandığında)
    return () => document.body.classList.remove("modal-open");
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>İletişim</h3>
          <button onClick={onClose} className="close-btn">
            × 
          </button>
        </div>

        <div className="modal-content">
          <div className="contact-item">
            <span className="icon">📞</span>
            <a href="tel:0507 206 6687">0507 206 6687 <br/>
            
            0531 370 7107</a>
          </div>
          <div className="contact-item">
            <span className="icon">📧</span>
            <a href="mailto:info@meridyeniklimlendirme.com">info@meridyeniklimlendirme.com</a>
          </div>
          <p className="working-hours">Hafta içi 09:00–19:00</p>
        </div>
      </div>
    </div>
  );
};