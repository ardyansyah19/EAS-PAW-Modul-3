import type { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { Buku } from "../entities/Buku.js";
import { Kategori } from "../entities/Kategori.js";
import { AppError } from "../middlewares/error.js";
import {
  buatBukuSchema,
  tambahKategoriBukuSchema,
  ubahBukuSchema,
} from "../schemas/buku.schema.js";

export async function listBuku(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const repo = AppDataSource.getRepository(Buku);
    let data = await repo.find({
      relations: { kategori: true },
      order: { id: "ASC" },
    });

    if (typeof req.query.penulis === "string" && req.query.penulis.trim()) {
      const cari = req.query.penulis.trim().toLowerCase();
      data = data.filter((b) => b.penulis.toLowerCase().includes(cari));
    }

    if (req.query.tersedia === "true") {
      data = data.filter((b) => b.stok > 0);
    }

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function getBukuById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      throw new AppError("Buku tidak ditemukan", 404);
    }

    const repo = AppDataSource.getRepository(Buku);
    const buku = await repo.findOne({
      where: { id },
      relations: { kategori: true },
    });

    if (!buku) {
      throw new AppError("Buku tidak ditemukan", 404);
    }

    res.json({ success: true, data: buku });
  } catch (err) {
    next(err);
  }
}

export async function createBuku(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const payload = buatBukuSchema.parse(req.body);
    const repo = AppDataSource.getRepository(Buku);

    const duplikat = await repo.findOneBy({ isbn: payload.isbn });
    if (duplikat) {
      throw new AppError("ISBN sudah terdaftar", 409);
    }

    const buku = repo.create({
      judul: payload.judul,
      penulis: payload.penulis,
      isbn: payload.isbn,
      stok: payload.stok,
      kategori: [],
    });

    const saved = await repo.save(buku);
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

export async function updateBuku(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    const payload = ubahBukuSchema.parse(req.body);
    const repo = AppDataSource.getRepository(Buku);

    const buku = await repo.findOne({
      where: { id },
      relations: { kategori: true },
    });
    if (!buku) {
      throw new AppError("Buku tidak ditemukan", 404);
    }

    if (payload.isbn && payload.isbn !== buku.isbn) {
      const duplikat = await repo.findOneBy({ isbn: payload.isbn });
      if (duplikat) {
        throw new AppError("ISBN sudah terdaftar", 409);
      }
      buku.isbn = payload.isbn;
    }

    if (payload.judul !== undefined) buku.judul = payload.judul;
    if (payload.penulis !== undefined) buku.penulis = payload.penulis;
    if (payload.stok !== undefined) buku.stok = payload.stok;

    const saved = await repo.save(buku);
    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

export async function deleteBuku(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    const repo = AppDataSource.getRepository(Buku);

    const buku = await repo.findOneBy({ id });
    if (!buku) {
      throw new AppError("Buku tidak ditemukan", 404);
    }

    await repo.remove(buku);
    res.json({ success: true, message: "Buku berhasil dihapus" });
  } catch (err) {
    next(err);
  }
}

export async function tambahKategoriBuku(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const bukuId = Number(req.params.id);
    const { kategoriId } = tambahKategoriBukuSchema.parse(req.body);

    const bukuRepo = AppDataSource.getRepository(Buku);
    const kategoriRepo = AppDataSource.getRepository(Kategori);

    const buku = await bukuRepo.findOne({
      where: { id: bukuId },
      relations: { kategori: true },
    });
    if (!buku) {
      throw new AppError("Buku tidak ditemukan", 404);
    }

    const kategori = await kategoriRepo.findOneBy({ id: kategoriId });
    if (!kategori) {
      throw new AppError("Kategori tidak ditemukan", 404);
    }

    const sudahAda = buku.kategori.some((k) => k.id === kategori.id);
    if (!sudahAda) {
      buku.kategori.push(kategori);
      await bukuRepo.save(buku);
    }

    res.status(201).json({ success: true, data: buku });
  } catch (err) {
    next(err);
  }
}
