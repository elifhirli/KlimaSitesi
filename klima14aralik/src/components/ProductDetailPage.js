import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";

const API_BASE = "https://meridyeniklimlendirme.com";

export const ProductFullPage = ({ onContactClick }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Ürüne girince / ürün değişince sayfayı en üste al
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [id]);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/api/products/${id}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProduct(data);
      } catch (e) {
        console.error("Ürün alınamadı:", e);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const formatPrice = (price) => {
    if (price == null) return "Fiyat Sorunuz";
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(price);
  };

  if (loading) return <div>Yükleniyor...</div>;
  if (!product) return <div>Ürün bulunamadı.</div>;

  return (
    <>
      <Navbar isRelative={true} onContactClick={onContactClick} />

      <main className="pf-page">
        <div className="pf-breadcrumb">
          <Link to="/">Ana Sayfa</Link> &gt; {product.mainCategory} &gt;{" "}
          {product.subCategory} &gt; <span>{product.name}</span>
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

            <dl className="pf-meta">
              <div>
                <dt>Marka</dt>
                <dd>{product.brand || "-"}</dd>
              </div>
              <div>
                <dt>Ürün kodu</dt>
                <dd>{product.code || product.id}</dd>
              </div>
              <div>
                <dt>Stok Durumu</dt>
                <dd>{product.stockStatus || "Stokta Var"}</dd>
              </div>
            </dl>

            <p className="pf-description">
              {product.description ||
                "Ürün açıklaması buraya gelecek. Burayı daha sonra doldurabilirsin."}
            </p>

            <div className="pf-price">{formatPrice(product.price)}</div>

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
    </>
  );
};
