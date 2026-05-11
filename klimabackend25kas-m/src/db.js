// src/db.js
import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  // ssl: { rejectUnauthorized: false } // Uzak sunucuda SSL gerekiyorsa aç
});

// Sunucu açılırken bir kere test et
export async function initDb() {
  try {
    const { rows } = await pool.query("SELECT 1 AS ok");
    if (rows?.[0]?.ok === 1) {
      console.log(
        `✅ Connected to Postgres → ${process.env.PGHOST}:${process.env.PGPORT} / ${process.env.PGDATABASE}`
      );
    }
  } catch (err) {
    console.error("❌ Postgres connection failed:", err.message);
    throw err; // server listen başlamasın; hatayı gör
  }
}