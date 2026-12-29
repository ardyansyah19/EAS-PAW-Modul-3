import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { Anggota } from "./entities/Anggota.js";
import { Buku } from "./entities/Buku.js";
import { Kategori } from "./entities/Kategori.js";
import { Peminjaman } from "./entities/Peminjaman.js";
import { Init1700000000000 } from "./migrations/1700000000000-init.js";
import { Peminjaman1700000000001 } from "./migrations/1700000000001-peminjaman.js";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || "perpustakaan",
  password: process.env.DB_PASSWORD || "perpustakaan",
  database: process.env.DB_NAME || "perpustakaan",
  synchronize: false,
  logging: false,
  entities: [Kategori, Buku, Anggota, Peminjaman],
  migrations: [Init1700000000000, Peminjaman1700000000001],
});
import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { Anggota } from "./entities/Anggota.js";
import { Buku } from "./entities/Buku.js";
import { Kategori } from "./entities/Kategori.js";
import { Peminjaman } from "./entities/Peminjaman.js";
import { Init1700000000000 } from "./migrations/1700000000000-init.js";
import { Peminjaman1700000000001 } from "./migrations/1700000000001-peminjaman.js";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || "perpustakaan",
  password: process.env.DB_PASSWORD || "perpustakaan",
  database: process.env.DB_NAME || "perpustakaan",
  synchronize: false,
  logging: false,
  entities: [Kategori, Buku, Anggota, Peminjaman],
  migrations: [Init1700000000000, Peminjaman1700000000001],
});
