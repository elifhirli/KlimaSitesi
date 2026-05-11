// src/components/Categories.js
import React, { useState } from "react";
import "../styles/Categories.css";

// Görseller
import splitklima from "../assets/splitklima.png";
import multisplitklima from "../assets/euroformresim.png";
// Marka ve Kategori Sonuçlarını Gösteren Bileşen
import { CategoryResults } from "./BrandCategories";

// --- MARKA VERİLERİ ---
const BRANDS = [
  { id: 1, name: "Mitsubishi", imageUrl: splitklima },
  { id: 2, name: "EuroForm", imageUrl: multisplitklima },
];

export const Categories = ({ onContactClick }) => {
  const [selectedBrandId, setSelectedBrandId] = useState(null);

  if (!selectedBrandId) {
    return (
      <section className="products" id="urunler">
        <h2>Markalar</h2>

        <div className="products__grid">
          {BRANDS.map((brand) => (
            <ProductCard
              key={brand.id}
              title={brand.name}
              image={brand.imageUrl}
              onClick={() => setSelectedBrandId(brand.id)}
              highlighted={selectedBrandId === brand.id}
            />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="products" id="urunler">
      <button
        onClick={() => setSelectedBrandId(null)}
        className="back-button"
      >
        ← Marka Seçimine Geri Dön
      </button>

      <CategoryResults
        brandId={selectedBrandId}
        onContactClick={onContactClick}
      />
    </section>
  );
};

// Alt bileşen (Hem marka hem de ana kategori kartları için kullanılır)
const ProductCard = ({ title, image, highlighted = false, onClick }) => {
  return (
    <div
      className={`card ${highlighted ? "card--highlighted" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" ? onClick?.() : null)}
    >
      <div className="card__bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="card__overlay" />
      <div className="card__content">
        <span className="card__accent" />
        <h3 className="card__title">{title}</h3>
        <button className="card__button" type="button">
          Detay
        </button>
      </div>
    </div>
  );
};
