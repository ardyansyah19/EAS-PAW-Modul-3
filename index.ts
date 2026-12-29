import "reflect-metadata";
import "dotenv/config";
import app from "./app.js";
import { AppDataSource } from "./data-source.js";

const PORT = Number(process.env.PORT) || 4000;

async function bootstrap(): Promise<void> {
  await AppDataSource.initialize();
  console.log("Database PostgreSQL terhubung. - index.ts:10");

  app.listen(PORT, () => {
    console.log(`API Modul 03 berjalan di http://localhost:${PORT} - index.ts:13`);
  });
}

bootstrap().catch((err) => {
  console.error("Gagal menjalankan server API: - index.ts:18", err);
  process.exit(1);
});
import "reflect-metadata";
import "dotenv/config";
import app from "./app.js";
import { AppDataSource } from "./data-source.js";

const PORT = Number(process.env.PORT) || 4000;

async function bootstrap(): Promise<void> {
  await AppDataSource.initialize();
  console.log("Database PostgreSQL terhubung. - index.ts:10");

  app.listen(PORT, () => {
    console.log(`API Modul 03 berjalan di http://localhost:${PORT} - index.ts:13`);
  });
}

bootstrap().catch((err) => {
  console.error("Gagal menjalankan server API: - index.ts:18", err);
  process.exit(1);
});
