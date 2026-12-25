import { Router } from "express";
import {
  createKategori,
  deleteKategori,
  getKategoriById,
  listKategori,
  updateKategori,
} from "../controllers/kategori.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", listKategori);
router.get("/:id", getKategoriById);
router.post("/", authMiddleware, createKategori);
router.put("/:id", authMiddleware, updateKategori);
router.delete("/:id", authMiddleware, deleteKategori);

export default router;
