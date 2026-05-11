// src/components/Information.js
import React from "react";
import "../styles/Information.css";

const formatPrice = (price) => {
  if (price == null) return "Fiyat Sorunuz";
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
  }).format(price);
};

const Information = ({ product, onContactClick }) => {
  if (!product) return null;

  return (
    <main className="pf-page">
      <div className="pf-breadcrumb">
        Ana Sayfa &gt; {product.mainCategory} &gt; {product.subCategory} &gt;{" "}
        <span className="pf-breadcrumb-current">
          {product.brand} {product.name}
        </span>
      </div>

      <section className="pf-layout">
        <div className="pf-image">
          <img
            src={product.imageUrl || "/placeholder.png"}
            alt={product.name}
          />
        </div>

        <div className="pf-info">
          <h1 className="pf-title">
            {product.brand} {product.name}
          </h1>

          <div className="pf-meta-grid">
            <div className="pf-meta-item">
              <span className="pf-meta-label">Marka</span>
              <span className="pf-meta-value">{product.brand || "-"}</span>
            </div>
            <div className="pf-meta-item">
              <span className="pf-meta-label">Ürün kodu</span>
              <span className="pf-meta-value">{product.code || product.id}</span>
            </div>
            <div className="pf-meta-item">
              <span className="pf-meta-label">Stok Durumu</span>
              <span className="pf-meta-value">
                {product.stockStatus || "Stokta Var"}
              </span>
            </div>
          </div>

          <p className="pf-description">
            {product.description ||
              "Ürün açıklaması buraya gelecek. Bu alanı daha sonra detaylandırabilirsin."}
          </p>

          <div className="pf-price-block">
            <div className="pf-price">{formatPrice(product.price)}</div>
            <div className="pf-price-note">KDV Dahil</div>
          </div>

          {/* ✅ Sepet yok → sadece iletişim */}
          <div className="pf-actions">
            <button
              type="button"
              className="pf-btn pf-btn--ghost"
              onClick={() => onContactClick && onContactClick()}
            >
              İletişime Geç
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Information;
