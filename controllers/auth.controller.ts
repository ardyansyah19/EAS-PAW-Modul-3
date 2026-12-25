import bcrypt from "bcrypt";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source.js";
import { Anggota } from "../entities/Anggota.js";
import type { AuthRequest } from "../middlewares/auth.js";
import { AppError } from "../middlewares/error.js";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = registerSchema.parse(req.body);
    const repo = AppDataSource.getRepository(Anggota);

    const existing = await repo.findOneBy({ email: payload.email });
    if (existing) {
      throw new AppError("Email sudah terdaftar", 409);
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);

    const anggota = repo.create({
      nama: payload.nama,
      email: payload.email,
      password: passwordHash,
      alamat: payload.alamat ?? null,
    });
    const saved = await repo.save(anggota);

    res.status(201).json({
      success: true,
      data: {
        id: saved.id,
        nama: saved.nama,
        email: saved.email,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = loginSchema.parse(req.body);
    const repo = AppDataSource.getRepository(Anggota);

    const anggota = await repo.findOneBy({ email: payload.email });
    if (!anggota) {
      throw new AppError("Email atau password salah", 401);
    }

    const cocok = await bcrypt.compare(payload.password, anggota.password);
    if (!cocok) {
      throw new AppError("Email atau password salah", 401);
    }

    const secret = process.env.JWT_SECRET || "rahasia-ujian-paw-2026-ganti-di-produksi";
    const expiresIn = process.env.JWT_EXPIRES_IN || "1d";

    const token = jwt.sign(
      { id: anggota.id, email: anggota.email, nama: anggota.nama },
      secret,
      { expiresIn: expiresIn as jwt.SignOptions["expiresIn"] }
    );

    res.json({
      success: true,
      data: {
        token,
        anggota: {
          id: anggota.id,
          nama: anggota.nama,
          email: anggota.email,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function profil(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError("Token tidak ditemukan", 401);
    }

    const repo = AppDataSource.getRepository(Anggota);
    const anggota = await repo.findOne({
      where: { id: req.user.id },
      select: { id: true, nama: true, email: true, alamat: true },
    });

    if (!anggota) {
      throw new AppError("Anggota tidak ditemukan", 404);
    }

    res.json({
      success: true,
      data: {
        id: anggota.id,
        nama: anggota.nama,
        email: anggota.email,
      },
    });
  } catch (err) {
    next(err);
  }
}
