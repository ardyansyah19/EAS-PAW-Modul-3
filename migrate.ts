import { AppDataSource } from "./data-source.js";

async function run(): Promise<void> {
  try {
    await AppDataSource.initialize();
    const hasil = await AppDataSource.runMigrations();

    for (const m of hasil) {
      console.log(`- ${m.name}`);
    }
    console.log(`Migrasi selesai: ${hasil.length} migrasi dijalankan.`);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

run().catch((err) => {
  console.error("Gagal menjalankan migrasi:", err);
  process.exit(1);
});
import { AppDataSource } from "./data-source.js";

async function run(): Promise<void> {
  try {
    await AppDataSource.initialize();
    const hasil = await AppDataSource.runMigrations();

    for (const m of hasil) {
      console.log(`- ${m.name}`);
    }
    console.log(`Migrasi selesai: ${hasil.length} migrasi dijalankan.`);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

run().catch((err) => {
  console.error("Gagal menjalankan migrasi:", err);
  process.exit(1);
});
