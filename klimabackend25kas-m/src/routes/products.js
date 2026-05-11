// src/routes/products.js
import express from "express";
import { pool } from "../db.js";


const router = express.Router();

/**
 * GET /api/products?brandId=&subCatId=&category=
 * Dinamik filtreleme. Parametre verilmezse tüm ürünleri listeler.
 */
router.get("/", async (req, res) => {
  try {
    const { brandId, subCatId, category } = req.query;

    let whereConditions = [];
    let params = [];
    let paramIndex = 1;

    // Marka filtresi
    if (brandId) {
      whereConditions.push(`p.brand_id = $${paramIndex++}`);
      params.push(brandId);
    }

    // Alt kategori filtresi
    if (subCatId) {
      whereConditions.push(`p.sub_category_id = $${paramIndex++}`);
      params.push(subCatId);
    }

    // Ana kategori filtresi (duvar/multi/ticari/vrf)
    if (category) {
      const catMap = {
        duvar: "Duvar Tip Split Klimalar",
        multi: "Multi Klimalar",
        ticari: "Ticari Klimalar",
        vrf: "VRF Klima",
      };

      const mapped = catMap[category];
      if (mapped) {
        whereConditions.push(`mc.name = $${paramIndex++}`);
        params.push(mapped);
      }
    }

    const whereClause =
      whereConditions.length > 0
        ? `WHERE ${whereConditions.join(" AND ")}`
        : "";

    const sql = `
      SELECT 
        p.id,
        p.model_name AS name,
        b.name AS brand,
        mc.name AS "mainCategory",
        sc.name AS "subCategory",
        p.capacity_btu AS btu,
        p.price,
        p.description,
        p.image_url AS "imageUrl"
      FROM products p
      LEFT JOIN brands b ON b.id = p.brand_id
      LEFT JOIN sub_categories sc ON sc.id = p.sub_category_id
      LEFT JOIN main_categories mc ON mc.id = sc.main_category_id
      ${whereClause}
      ORDER BY p.id;
    `;

    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/products error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET /api/products/main-categories
 * Tüm ana kategorileri listeler.
 */
// GET /api/products/main-categories?brandId=1
router.get("/main-categories", async (req, res) => {
  try {
    const { brandId } = req.query;

    if (!brandId) {
      return res
        .status(400)
        .json({ error: "brandId parametresi zorunludur." });
    }

    const sql = `
      SELECT DISTINCT 
    mc.id, 
    mc.name
  FROM main_categories mc
  JOIN sub_categories sc 
    ON sc.main_category_id = mc.id
  WHERE sc.brand_id = $1
  ORDER BY mc.id;
`;

    const result = await pool.query(sql, [brandId]);
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/products/main-categories error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


/**
 * GET /api/products/sub-categories?mainCatId=&brandId=
 *
 * NOT:
 *  - mainCatId ZORUNLU
 *  - brandId opsiyonel (şu an SQL'de kullanmıyoruz, istersen ileride eklersin)
 *  - Böylece seçilen ana kategoriye ait TÜM alt kategoriler gelir.
 */
router.get("/sub-categories", async (req, res) => {
  try {
    const { mainCatId, brandId } = req.query;

    if (!mainCatId) {
      return res.status(400).json({
        error: "mainCatId parametresi zorunludur.",
      });
    }

    let sql = `
      SELECT 
        sc.id,
        sc.name
      FROM sub_categories sc
      WHERE sc.main_category_id = $1
    `;
    const params = [mainCatId];

    if (brandId) {
      sql += " AND sc.brand_id = $2";
      params.push(brandId);
    }

    sql += " ORDER BY sc.id;";

    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/products/sub-categories error:", err);
    res.status(500).json({ error: "Server error" });
  }
});



/**
 * GET /api/products/:id/media
 * Ürün medyaları
 */
router.get("/:id/media", async (req, res) => {
  try {
    const { id } = req.params;

    const sql = `
    SELECT 
        image_url AS "imageUrl",
        'image' AS type,
        '' AS description,
        id AS "sortOrder"
      FROM product_images_and_specs
      WHERE product_id = $1 AND image_url IS NOT NULL
      ORDER BY id;
    `;

    const result = await pool.query(sql, [id]);
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/products/:id/media error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET /api/products/:id
 * Tek ürün detay
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const sql = `
      SELECT 
        p.id,
        p.model_name AS name,
        b.name AS brand,
        mc.name AS "mainCategory",
        sc.name AS "subCategory",
        p.capacity_btu AS btu,
        p.price,
        p.description,
        p.image_url AS "imageUrl"
      FROM products p
      JOIN brands b ON b.id = p.brand_id
      JOIN sub_categories sc ON sc.id = p.sub_category_id
      JOIN main_categories mc ON mc.id = sc.main_category_id
      WHERE p.id = $1;
    `;

    const result = await pool.query(sql, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Ürün bulunamadı." });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("GET /api/products/:id error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;