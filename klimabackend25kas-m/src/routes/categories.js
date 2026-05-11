// src/routes/categories.js
import express from "express";
import { pool } from "../db.js";

const router = express.Router();

/**
 * GET /api/main-categories
 * Tüm ana kategorileri listeler
 */
router.get("/", async (req, res) => {
  try {
    const sql = `
      SELECT 
        id, 
        name
      FROM main_categories
      ORDER BY id;
    `;

    const result = await pool.query(sql);
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/main-categories error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
