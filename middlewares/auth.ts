import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "./error.js";

export interface JwtPayload {
  id: number;
  email: string;
  nama: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export function authMiddleware(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): void {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    next(new AppError("Token tidak ditemukan", 401));
    return;
  }

  const token = header.slice(7).trim();
  if (!token) {
    next(new AppError("Token tidak ditemukan", 401));
    return;
  }

  try {
    const secret = process.env.JWT_SECRET || "rahasia-ujian-paw-2026-ganti-di-produksi";
    const decoded = jwt.verify(token, secret) as JwtPayload;
    req.user = decoded;
    next();
  } catch {
    next(new AppError("Token tidak valid atau kedaluwarsa", 401));
  }
}
