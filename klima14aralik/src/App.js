// src/App.js
import React, { useState } from "react";
import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";

import { Navbar } from "./components/Navbar";
import { Info } from "./components/Info";
import { Contact } from "./components/Contact";
import { Anasayfa } from "./components/Anasayfa";
import { Categories } from "./components/Categories";
import { Footers } from "./components/Footers";
import { ProductDetails } from "./components/ProductDetails";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const scrollToTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar
        isHome={isHome}
        onContactClick={() => setIsContactOpen(true)}
        onHomeClick={scrollToTopSmooth}
      />

      <Contact
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* ✅ Route değişince otomatik en üste */}
      <ScrollToTop />

      <Routes>
        <Route
          path="/products/:id"
          element={
            <div className="App">
              <main id="product-details">
                <ProductDetails onContactClick={() => setIsContactOpen(true)} />
              </main>
              <Footers />
            </div>
          }
        />

        <Route
          path="*"
          element={
            <div className="App">
              <main id="anasayfa">
                <Anasayfa />
                <Info />
                <Categories onContactClick={() => setIsContactOpen(true)} />
              </main>
              <Footers />
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;
