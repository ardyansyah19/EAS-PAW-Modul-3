import { Router } from "express";
import { login, profil, register } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profil", authMiddleware, profil);

export default router;
