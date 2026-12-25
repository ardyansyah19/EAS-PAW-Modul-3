import { Router } from "express";
import {
  createBuku,
  deleteBuku,
  getBukuById,
  listBuku,
  tambahKategoriBuku,
  updateBuku,
} from "../controllers/buku.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", listBuku);
router.get("/:id", getBukuById);
router.post("/", authMiddleware, createBuku);
router.put("/:id", authMiddleware, updateBuku);
router.delete("/:id", authMiddleware, deleteBuku);
router.post("/:id/kategori", authMiddleware, tambahKategoriBuku);

export default router;
