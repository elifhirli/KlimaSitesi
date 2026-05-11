// src/components/ProductDetails.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "../styles/ProductDetails.css";

const API_BASE = "https://meridyeniklimlendirme.com";

export const ProductDetails = ({ onContactClick }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [id]);

  useEffect(() => {
    if (!id) return;
    setLoading(true);

    const fetchAllDetails = async () => {
      try {
        const productRes = await fetch(`${API_BASE}/api/products/${id}`);
        if (!productRes.ok) {
          throw new Error(`HTTP ${productRes.status} on product details`);
        }
        const productData = await productRes.json();
        setProduct(productData);
      } catch (err) {
        console.error("Ürün detayları alınamadı:", err);
        setProduct(null);
        setLoading(false);
        return;
      }

      try {
        const mediaRes = await fetch(`${API_BASE}/api/products/${id}/media`);
        if (!mediaRes.ok) {
          console.warn(`Media isteği hata verdi: HTTP ${mediaRes.status}`);
          setMedia([]);
        } else {
          const mediaData = await mediaRes.json();
          setMedia(mediaData);
        }
      } catch (err) {
        console.warn("Medya alınırken hata oluştu:", err);
        setMedia([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllDetails();
  }, [id]);

  const formatPrice = (price) => {
    if (price == null) return "Fiyat Sorunuz";
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(price);
  };

  if (loading && !product) {
    return <div className="specs-container">Yükleniyor...</div>;
  }

  if (!product) {
    return <div className="specs-container">Ürün detayları bulunamadı.</div>;
  }

  const mainImageUrl = product.imageUrl
    ? `${API_BASE}/uploads/${product.imageUrl.replace(/^\//, "")}`
    : `${API_BASE}/uploads/products/${product.id}.jpg`;

  return (
    <div className="pd-scroll">
      <div className="pd-container">
        {/* SOL: Görsel */}
        <div className="pd-image-col">
          <div className="pd-image-wrapper">
            <img
              src={mainImageUrl}
              alt={`${product.brand} ${product.name}`}
              className="pd-main-image"
            />
          </div>
        </div>

        {/* SAĞ: Bilgiler */}
        <div className="pd-info-col">
          <div className="pd-header-group">
            <h1 className="pd-title">
              {product.brand} {product.name}
            </h1>
            <div className="pd-meta">
              {product.mainCategory} &raquo; {product.subCategory}
            </div>
          </div>

          <div className="pd-specs-area">
            <table className="pd-minimal-table">
              <tbody>
                <tr>
                  <th>Marka</th>
                  <td>{product.brand}</td>
                </tr>
                <tr>
                  <th>Model Adı</th>
                  <td>{product.name}</td>
                </tr>
                <tr>
                  <th>Kapasite</th>
                  <td>{product.btu ? `${product.btu} BTU` : "-"}</td>
                </tr>
                <tr>
                  <th>Açıklama</th>
                  <td>{product.description || "-"}</td>
                </tr>
                <tr>
                  <th>Stok Durumu</th>
                  <td style={{ color: "green", fontWeight: "600" }}>
                    Stokta Var
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <hr className="pd-divider" />

          {/* Fiyat + İletişim (Sepet yok) */}
          <div className="pd-action-area">
            <div className="pd-price-tag">{formatPrice(product.price)}</div>

            <button
              type="button"
              className="pd-add-btn"
              onClick={() => onContactClick && onContactClick()}
            >
              İletişime Geç
            </button>
          </div>

          {/* Media kısmını kullanıyorsan aşağıya bırakabilirsin */}
        </div>
      </div>
    </div>
  );
};
