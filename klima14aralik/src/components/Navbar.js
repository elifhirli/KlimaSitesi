// src/components/Navbar.js
import React from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export const Navbar = ({ onContactClick, onHomeClick, isHome }) => {
  const navigate = useNavigate();

  const closeMenu = () => {
    const checkbox = document.getElementById("menu-toggle");
    if (checkbox) checkbox.checked = false;
  };

const scrollTop = () => {
  // En sağlam: direkt #anasayfa'ya kaydır
  const el = document.getElementById("anasayfa");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    // fallback
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};


  const handleHomeClick = (e) => {
    e?.preventDefault?.();
    closeMenu();

    if (isHome) {
      // Aynı sayfadaysak direkt en üste
      scrollTop();
      return;
    }

    // Home değilsek önce anasayfaya git, sonra en üste
    navigate("/");
    setTimeout(() => {
      scrollTop();
    }, 50);
  };

  const handleProductsClick = (e) => {
    e?.preventDefault?.();
    closeMenu();

    if (isHome) {
      // react-scroll ile urunler'e kaydır
      const el = document.getElementById("urunler");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // başka sayfadaysak: önce anasayfaya git, sonra urunler'e kaydır
    navigate("/");
    setTimeout(() => {
      const el = document.getElementById("urunler");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="navbar">
      <div className="main">
        {/* LOGO: tıkla → anasayfa + en üste */}
        <a href="/" className="logo-link" onClick={handleHomeClick}>
          {/* <img ... /> */}
        </a>



        <div className="navbar-center">
          {/* Anasayfa: en üste scroll */}
          <a href="/" className="link" onClick={handleHomeClick}>
            Anasayfa
          </a>

          {/* Ürünler: urunler bölümüne scroll */}
          <a href="/#urunler" className="link" onClick={handleProductsClick}>
            Ürünler
          </a>

          {/* İletişim: modal aç */}
          <button
            className="link contact-button"
            type="button"
            onClick={() => {
              closeMenu();
              onContactClick && onContactClick();
            }}
          >
            İletişim
          </button>
        </div>
      </div>
    </div>
  );
};
