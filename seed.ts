import bcrypt from "bcrypt";
import { AppDataSource } from "./data-source.js";
import { Anggota } from "./entities/Anggota.js";
import { Buku } from "./entities/Buku.js";
import { Kategori } from "./entities/Kategori.js";

async function seed(): Promise<void> {
  await AppDataSource.initialize();

  const kategoriRepo = AppDataSource.getRepository(Kategori);
  const bukuRepo = AppDataSource.getRepository(Buku);
  const anggotaRepo = AppDataSource.getRepository(Anggota);

  let katKomputer = await kategoriRepo.findOneBy({ nama: "Komputer" });
  if (!katKomputer) {
    katKomputer = await kategoriRepo.save(
      kategoriRepo.create({ nama: "Komputer" })
    );
  }

  let katMatematika = await kategoriRepo.findOneBy({ nama: "Matematika" });
  if (!katMatematika) {
    katMatematika = await kategoriRepo.save(
      kategoriRepo.create({ nama: "Matematika" })
    );
  }

  const daftarBuku = [
    {
      judul: "Pengantar Basis Data",
      penulis: "Andi Pratama",
      isbn: "978-001",
      stok: 3,
      kategori: [katKomputer],
    },
    {
      judul: "Jaringan Komputer",
      penulis: "Siti Rahma",
      isbn: "978-002",
      stok: 1,
      kategori: [],
    },
  ];

  for (const data of daftarBuku) {
    const ada = await bukuRepo.findOneBy({ isbn: data.isbn });
    if (!ada) {
      await bukuRepo.save(bukuRepo.create(data));
    }
  }

  const rina = await anggotaRepo.findOneBy({ email: "rina@example.com" });
  if (!rina) {
    const hash = await bcrypt.hash("rahasia123", 10);
    await anggotaRepo.save(
      anggotaRepo.create({
        nama: "Rina",
        email: "rina@example.com",
        password: hash,
        alamat: null,
      })
    );
  }

  console.log("Seed selesai. - seed.ts:65");
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("Gagal seed database: - seed.ts:70", err);
  process.exit(1);
});

import bcrypt from "bcrypt";
import { AppDataSource } from "./data-source.js";
import { Anggota } from "./entities/Anggota.js";
import { Buku } from "./entities/Buku.js";
import { Kategori } from "./entities/Kategori.js";

async function seed(): Promise<void> {
  await AppDataSource.initialize();

  const kategoriRepo = AppDataSource.getRepository(Kategori);
  const bukuRepo = AppDataSource.getRepository(Buku);
  const anggotaRepo = AppDataSource.getRepository(Anggota);

  let katKomputer = await kategoriRepo.findOneBy({ nama: "Komputer" });
  if (!katKomputer) {
    katKomputer = await kategoriRepo.save(
      kategoriRepo.create({ nama: "Komputer" })
    );
  }

  let katMatematika = await kategoriRepo.findOneBy({ nama: "Matematika" });
  if (!katMatematika) {
    katMatematika = await kategoriRepo.save(
      kategoriRepo.create({ nama: "Matematika" })
    );
  }

  const daftarBuku = [
    {
      judul: "Pengantar Basis Data",
      penulis: "Andi Pratama",
      isbn: "978-001",
      stok: 3,
      kategori: [katKomputer],
    },
    {
      judul: "Jaringan Komputer",
      penulis: "Siti Rahma",
      isbn: "978-002",
      stok: 1,
      kategori: [],
    },
  ];

  for (const data of daftarBuku) {
    const ada = await bukuRepo.findOneBy({ isbn: data.isbn });
    if (!ada) {
      await bukuRepo.save(bukuRepo.create(data));
    }
  }

  const rina = await anggotaRepo.findOneBy({ email: "rina@example.com" });
  if (!rina) {
    const hash = await bcrypt.hash("rahasia123", 10);
    await anggotaRepo.save(
      anggotaRepo.create({
        nama: "Rina",
        email: "rina@example.com",
        password: hash,
        alamat: null,
      })
    );
  }

  console.log("Seed selesai. - seed.ts:65");
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("Gagal seed database: - seed.ts:70", err);
  process.exit(1);
});
