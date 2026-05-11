// src/server.js
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import dotenv from "dotenv";
import productRoutes from "./routes/products.js";
import { initDb } from "./db.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use(
  cors({
    origin: ["https://meridyeniklimlendirme.com", "https://www.meridyeniklimlendirme.com"],
    credentials: true,
  })
);

app.use(morgan("dev"));
app.use(express.json());


app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);


app.use(
  "/uploads/products",
  express.static(path.join(__dirname, "uploads","products"), {
    setHeaders: (res) => {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    },
  })
);

// ---- API rotaları ----
app.use("/api/products", productRoutes);

// Sağlık kontrolü
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// 404
app.use((_, res) =>
  res.status(404).json({ ok: false, message: "Route not found" })
);

const PORT = process.env.PORT || 7070;

initDb()
  .then(() => {
    app.listen(PORT, () => { 
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch(() => {
    process.exit(1);
  });

process.on("unhandledRejection", (r) =>
  console.error("unhandledRejection:", r)
);
process.on("uncaughtException", (e) =>
  console.error("uncaughtException:", e)
);