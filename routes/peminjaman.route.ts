import { Router } from "express";
import {
  createPeminjaman,
  listPeminjaman,
} from "../controllers/peminjaman.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", authMiddleware, listPeminjaman);
router.post("/", authMiddleware, createPeminjaman);

export default router;
