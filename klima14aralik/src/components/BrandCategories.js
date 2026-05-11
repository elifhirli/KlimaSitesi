// src/components/BrandCategories.js
import React, { useEffect, useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import "../styles/BrandCategories.css";


import multisplitklima from "../assets/multisplitklima.png";
import euroformmulti from "../assets/3201.jpg";
import profesyonelklima from "../assets/profesyonelklima.png";
import ticariklima from "../assets/ticariklima.jpg"
import splitklima from "../assets/splitklima.png";
import klima from "../assets/klima.jpg"; 


const API_BASE = "https://meridyeniklimlendirme.com";

export const CategoryResults = ({ brandId, subCategoryId, onContactClick }) => {
  // --- STATE ---
  const [mainCategories, setMainCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [categoryStatus, setCategoryStatus] = useState("idle"); // ana kategori durumu
  const [productStatus, setProductStatus] = useState("idle"); // ürün durumu

  const [currentBrandId, setCurrentBrandId] = useState(brandId || null);
  const [currentMainCategory, setCurrentMainCategory] = useState(null);
  const [currentSubCategoryId, setCurrentSubCategoryId] = useState(
    subCategoryId || null
  );

  const subCategoryNavRef = useRef(null);


  const categoryImages = {
    "Duvar Tip Split Klimalar": klima,
    "Multi Klimalar": multisplitklima,
    "Ticari Klimalar": profesyonelklima,
    "Split Klimalar": splitklima,
    "Multi-Split Klimalar" : euroformmulti,
    "Profesyonel Klimalar": ticariklima,
  };

  // 🔹 brandId prop'u değişince state resetle
  useEffect(() => {
    if (brandId !== undefined && brandId !== currentBrandId) {
      setCurrentBrandId(brandId);
      setCurrentMainCategory(null);
      setCurrentSubCategoryId(null);
      setProducts([]);
      setSubCategories([]);
      setCategoryStatus("idle");
      setProductStatus("idle");
    }
  }, [brandId, currentBrandId]);

  // 🔹 dışarıdan subCategoryId geliyorsa ona göre set et
  useEffect(() => {
    if (subCategoryId) {
      setCurrentSubCategoryId(subCategoryId);
    }
  }, [subCategoryId]);

  // 🔹 ALT KATEGORİ NAV'INA SCROLL
  useEffect(() => {
    if (
      currentMainCategory &&
      subCategories.length > 0 &&
      subCategoryNavRef.current
    ) {
      subCategoryNavRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [currentMainCategory, subCategories]);

  // 🔹 ANA KATEGORİLERİ ÇEK (brandId backend'e gönderilecek)
  useEffect(() => {
    if (!currentBrandId) return;

    const fetchMainCategories = async () => {
      setCategoryStatus("loading");
      try {
        const url = `${API_BASE}/api/products/main-categories?brandId=${currentBrandId}`;
        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();

        if (!data || data.length === 0) {
          setMainCategories([]);
          setCategoryStatus("empty");
        } else {
          setMainCategories(data);
          setCategoryStatus("ok");
        }
      } catch (e) {
        console.error("Ana Kategori çekme hatası:", e);
        setMainCategories([]);
        setCategoryStatus("error");
      }
    };

    fetchMainCategories();
  }, [currentBrandId]);

  // 🔹 Ana Kategori → Alt Kategoriler
  const fetchSubCategories = useCallback(
    async (mainCat) => {
      if (!mainCat || !currentBrandId) return;

      setCurrentSubCategoryId(null);
      setProducts([]);
      setProductStatus("idle");

      try {
        const url = `${API_BASE}/api/products/sub-categories?brandId=${currentBrandId}&mainCatId=${mainCat.id}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        console.log("SUB CATS GELEN:", data);

        setSubCategories(data || []);
        setCurrentMainCategory(mainCat);

        // İlk alt kategoriyi otomatik seç
        if (data && data.length > 0) {
          setCurrentSubCategoryId(data[0].id);
        }
      } catch (e) {
        console.error("Alt Kategori çekme hatası:", e);
        setSubCategories([]);
      }
    },
    [currentBrandId]
  );

  // 🔹 Alt Kategori → ÜRÜNLER
  useEffect(() => {
    if (!currentSubCategoryId || !currentBrandId) {
      setProducts([]);
      setProductStatus("idle");
      return;
    }

    const fetchProducts = async () => {
      setProductStatus("loading");
      try {
        const url = `${API_BASE}/api/products?subCatId=${currentSubCategoryId}&brandId=${currentBrandId}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        console.log("GELEN ÜRÜNLER:", data);

        setProducts(Array.isArray(data) ? data : []);
        setProductStatus("ok");
      } catch (e) {
        console.error("Ürün çekme hatası:", e);
        setProducts([]);
        setProductStatus("error");
      }
    };

    fetchProducts();
  }, [currentSubCategoryId, currentBrandId]);

  // --- JSX ---

  if (currentBrandId) {
    return (
      <div className="results">
        <div className="results__header">
          <h3 className="results__title">Markanın Kategorileri</h3>
          {categoryStatus === "loading" && (
            <span className="results__hint">Kategoriler yükleniyor…</span>
          )}
          {categoryStatus === "empty" && (
            <span className="results__hint">
              Bu markaya ait kategori bulunamadı.
            </span>
          )}
          {categoryStatus === "error" && (
            <span className="results__hint results__hint--error">
              Kategoriler yüklenirken bir hata oluştu.
            </span>
          )}
        </div>

        {/* ANA KATEGORİ KARTLARI */}
        {categoryStatus === "ok" && mainCategories.length > 0 && (
          <div className="category-cards-container">
            {mainCategories.map((cat) => {
              // ✅ SADECE GÖRSEL: backend'den imageUrl kullanma; cat.name ile assets eşle
              const img = categoryImages[cat.name] || null;

              return (
                <div
                  key={cat.id}
                  className="category-card"
                  onClick={() => fetchSubCategories(cat)}
                >
                  {img && (
                    <img
                      className="category-card__img"
                      src={img}
                      alt={cat.name}
                    />
                  )}
                  <div className="card-name">{cat.name}</div>
                  <div className="card-action">Detay</div>
                </div>
              );
            })}
          </div>
        )}

        {/* ALT KATEGORİ NAVİGASYONU */}
        {currentMainCategory && subCategories.length > 0 && (
          <div className="subcategory-nav-area" ref={subCategoryNavRef}>
            <div className="sub-category-list">
              {subCategories.map((sc) => (
                <button
                  key={sc.id}
                  className="sub-category-item"
                  onClick={() => setCurrentSubCategoryId(sc.id)}
                  data-active={
                    currentSubCategoryId === sc.id ? "true" : "false"
                  }
                >
                  {sc.name.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ÜRÜN LİSTESİ */}
        {currentSubCategoryId && (
          <div className="product-list-section">
            <div className="results__header" style={{ marginTop: "30px" }}>
              <h3 className="results__title">Seçilen Ürün Modelleri</h3>
              {products.length === 0 && productStatus === "ok" && (
                <span className="results__hint">
                  Bu alt kategoride ürün bulunamadı.
                </span>
              )}
            </div>

            {productStatus === "ok" && products.length > 0 && (
              <div className="results__grid results__grid--left">
                {products.map((p) => (
                  <ProductItem
                    key={p.id}
                    item={p}
                    onContactClick={onContactClick}
                  />
                ))}
              </div>
            )}

            {productStatus === "loading" && (
              <span
                className="results__hint"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                Ürünler yükleniyor…
              </span>
            )}

            {productStatus === "error" && (
              <span
                className="results__hint results__hint--error"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                Ürünler yüklenirken bir hata oluştu.
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // Marka seçilmemişse
  return (
    <div className="results">
      <div className="results__header">
        {categoryStatus === "loading" && (
          <span className="results__hint">
            Markaya ait kategoriler yükleniyor…
          </span>
        )}
        {categoryStatus === "error" && (
          <span className="results__hint results__hint--error">
            Kategori yüklenirken bir hata oluştu.
          </span>
        )}
        {categoryStatus === "idle" && (
          <span className="results__hint">Lütfen bir marka seçin.</span>
        )}
      </div>
    </div>
  );
};

// 🔻 ProductItem (dokunmadım)
const BASE_URL = "https://meridyeniklimlendirme.com";

export const ProductItem = ({ item, onContactClick }) => {
  const productLink = `/products/${item.id}`;
  const imgUrl = `${BASE_URL}/uploads/products/${item.id}.jpg`;

  return (
    <article className="pitem pitem--card">
      <Link to={productLink} style={{ textDecoration: "none", color: "inherit" }}>
        <div className="pitem__img" style={{ backgroundImage: `url(${imgUrl})` }} />
        <div className="pitem__body">
          <div className="pitem__meta-line">
            {item.brand ? item.brand : "-"} · {item.btu ? `${item.btu} BTU` : "-"}
          </div>
          <h4 className="pitem__name">
            {item.brand ? `${item.brand} ${item.name}` : item.name}
          </h4>
          <div className="pitem__price">
            {item.price
              ? new Intl.NumberFormat("tr-TR", {
                  style: "currency",
                  currency: "TRY",
                }).format(item.price)
              : "Fiyat Sorunuz"}
          </div>
        </div>
      </Link>

      <div className="pitem__actions pitem__actions--card-footer">
        <button
          className="pitem__btn pitem__btn--ghost"
          type="button"
          onClick={() => onContactClick && onContactClick()}
        >
          İletişime Geç
        </button>
      </div>
    </article>
  );
};
