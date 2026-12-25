import { z } from "zod";

export const buatBukuSchema = z.object({
  judul: z.string().trim().min(1, "judul tidak boleh kosong"),
  penulis: z.string().trim().min(1, "penulis tidak boleh kosong"),
  isbn: z.string().trim().min(1, "isbn tidak boleh kosong"),
  stok: z.coerce.number().int().min(0, "stok minimal 0").default(0),
});

export const ubahBukuSchema = z.object({
  judul: z.string().trim().min(1, "judul tidak boleh kosong").optional(),
  penulis: z.string().trim().min(1, "penulis tidak boleh kosong").optional(),
  isbn: z.string().trim().min(1, "isbn tidak boleh kosong").optional(),
  stok: z.coerce.number().int().min(0, "stok minimal 0").optional(),
});

export const tambahKategoriBukuSchema = z.object({
  kategoriId: z.coerce
    .number()
    .int()
    .positive("kategoriId harus berupa angka positif"),
});
