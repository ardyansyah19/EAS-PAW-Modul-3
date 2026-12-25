import { z } from "zod";

export const registerSchema = z.object({
  nama: z.string().trim().min(2, "nama minimal 2 karakter"),
  email: z.string().trim().email("format email tidak valid"),
  password: z.string().min(6, "password minimal 6 karakter"),
  alamat: z.string().nullable().optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("format email tidak valid"),
  password: z.string().min(1, "password wajib diisi"),
});
