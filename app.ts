import cors from "cors";
import express from "express";
import { errorMiddleware } from "./middlewares/error.js";
import authRoute from "./routes/auth.route.js";
import bukuRoute from "./routes/buku.route.js";
import kategoriRoute from "./routes/kategori.route.js";
import peminjamanRoute from "./routes/peminjaman.route.js";

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Request tanpa header Origin (mis. curl langsung) atau origin di daftar izin
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "API Perpustakaan berjalan" });
});

app.use("/api/auth", authRoute);
app.use("/api/kategori", kategoriRoute);
app.use("/api/buku", bukuRoute);
app.use("/api/peminjaman", peminjamanRoute);

app.use(errorMiddleware);

export default app;

import cors from "cors";
import express from "express";
import { errorMiddleware } from "./middlewares/error.js";
import authRoute from "./routes/auth.route.js";
import bukuRoute from "./routes/buku.route.js";
import kategoriRoute from "./routes/kategori.route.js";
import peminjamanRoute from "./routes/peminjaman.route.js";

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Request tanpa header Origin (mis. curl langsung) atau origin di daftar izin
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "API Perpustakaan berjalan" });
});

app.use("/api/auth", authRoute);
app.use("/api/kategori", kategoriRoute);
app.use("/api/buku", bukuRoute);
app.use("/api/peminjaman", peminjamanRoute);

app.use(errorMiddleware);

export default app;
