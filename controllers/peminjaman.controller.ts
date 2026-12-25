import type { NextFunction, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { Anggota } from "../entities/Anggota.js";
import { Buku } from "../entities/Buku.js";
import { Peminjaman } from "../entities/Peminjaman.js";
import type { AuthRequest } from "../middlewares/auth.js";
import { AppError } from "../middlewares/error.js";
import { buatPeminjamanSchema } from "../schemas/peminjaman.schema.js";

function formatTanggalISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function listPeminjaman(
  _req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const repo = AppDataSource.getRepository(Peminjaman);
    const data = await repo.find({
      relations: { buku: true, anggota: true },
      order: { id: "DESC" },
    });

    const sanitized = data.map((p) => ({
      id: p.id,
      tanggalPinjam: p.tanggalPinjam,
      tanggalKembali: p.tanggalKembali,
      status: p.status,
      buku: { id: p.buku.id, judul: p.buku.judul, stok: p.buku.stok },
      anggota: { id: p.anggota.id, nama: p.anggota.nama },
    }));

    res.json({ success: true, data: sanitized });
  } catch (err) {
    next(err);
  }
}

export async function createPeminjaman(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AppError("Token tidak ditemukan", 401);
    }

    const { bukuId } = buatPeminjamanSchema.parse(req.body);
    const anggotaId = req.user.id;

    const hasil = await AppDataSource.transaction(async (manager) => {
      const buku = await manager.findOne(Buku, {
        where: { id: bukuId },
        lock: { mode: "pessimistic_write" },
      });

      if (!buku) {
        throw new AppError("Buku tidak ditemukan", 404);
      }

      if (buku.stok <= 0) {
        throw new AppError("Stok buku habis", 409);
      }

      const anggota = await manager.findOne(Anggota, {
        where: { id: anggotaId },
        select: { id: true, nama: true, email: true },
      });

      if (!anggota) {
        throw new AppError("Anggota tidak ditemukan", 404);
      }

      // Kurangi stok buku di dalam transaksi
      buku.stok -= 1;
      await manager.save(Buku, buku);

      // Simpan data peminjaman
      const hariIni = new Date();
      const tujuhHariLagi = new Date(hariIni);
      tujuhHariLagi.setDate(tujuhHariLagi.getDate() + 7);

      const peminjaman = manager.create(Peminjaman, {
        bukuId: buku.id,
        anggotaId: anggota.id,
        tanggalPinjam: formatTanggalISO(hariIni),
        tanggalKembali: formatTanggalISO(tujuhHariLagi),
        status: "dipinjam",
      });

      const saved = await manager.save(Peminjaman, peminjaman);

      return {
        id: saved.id,
        buku: {
          id: buku.id,
          judul: buku.judul,
          sisaStok: buku.stok,
        },
        anggota: {
          id: anggota.id,
          nama: anggota.nama,
        },
        tanggalPinjam: saved.tanggalPinjam,
        status: saved.status,
      };
    });

    res.status(201).json({ success: true, data: hasil });
  } catch (err) {
    next(err);
  }
}
