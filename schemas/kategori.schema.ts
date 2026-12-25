import { z } from "zod";

export const buatKategoriSchema = z.object({
  nama: z.string().trim().min(1, "nama kategori wajib diisi"),
});

export const ubahKategoriSchema = z.object({
  nama: z.string().trim().min(1, "nama kategori wajib diisi"),
});
