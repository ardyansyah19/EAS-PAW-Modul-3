import type { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { Kategori } from "../entities/Kategori.js";
import { AppError } from "../middlewares/error.js";
import {
  buatKategoriSchema,
  ubahKategoriSchema,
} from "../schemas/kategori.schema.js";

export async function listKategori(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const repo = AppDataSource.getRepository(Kategori);
    const data = await repo.find({ order: { id: "ASC" } });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function getKategoriById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      throw new AppError("Kategori tidak ditemukan", 404);
    }

    const repo = AppDataSource.getRepository(Kategori);
    const kategori = await repo.findOneBy({ id });
    if (!kategori) {
      throw new AppError("Kategori tidak ditemukan", 404);
    }

    res.json({ success: true, data: kategori });
  } catch (err) {
    next(err);
  }
}

export async function createKategori(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = buatKategoriSchema.parse(req.body);
    const repo = AppDataSource.getRepository(Kategori);

    const existing = await repo.findOneBy({ nama: payload.nama });
    if (existing) {
      throw new AppError("Kategori sudah terdaftar", 409);
    }

    const kategori = repo.create({ nama: payload.nama });
    const saved = await repo.save(kategori);

    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

export async function updateKategori(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    const payload = ubahKategoriSchema.parse(req.body);
    const repo = AppDataSource.getRepository(Kategori);

    const kategori = await repo.findOneBy({ id });
    if (!kategori) {
      throw new AppError("Kategori tidak ditemukan", 404);
    }

    kategori.nama = payload.nama;
    const saved = await repo.save(kategori);

    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

export async function deleteKategori(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    const repo = AppDataSource.getRepository(Kategori);

    const kategori = await repo.findOneBy({ id });
    if (!kategori) {
      throw new AppError("Kategori tidak ditemukan", 404);
    }

    await repo.remove(kategori);
    res.json({ success: true, message: "Kategori berhasil dihapus" });
  } catch (err) {
    next(err);
  }
}
