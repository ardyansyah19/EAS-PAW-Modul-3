import type { MigrationInterface, QueryRunner } from "typeorm";

export class Init1700000000000 implements MigrationInterface {
  name = "Init1700000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "kategori" (
        "id" SERIAL PRIMARY KEY,
        "nama" character varying(100) NOT NULL UNIQUE
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "buku" (
        "id" SERIAL PRIMARY KEY,
        "judul" character varying(200) NOT NULL,
        "penulis" character varying(150) NOT NULL,
        "isbn" character varying(50) NOT NULL UNIQUE,
        "stok" integer NOT NULL DEFAULT 0
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "anggota" (
        "id" SERIAL PRIMARY KEY,
        "nama" character varying(150) NOT NULL,
        "email" character varying(150) NOT NULL UNIQUE,
        "password" character varying(255) NOT NULL,
        "alamat" text NULL
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "buku_kategori" (
        "buku_id" integer NOT NULL,
        "kategori_id" integer NOT NULL,
        PRIMARY KEY ("buku_id", "kategori_id"),
        CONSTRAINT "FK_buku_kategori_buku" FOREIGN KEY ("buku_id") REFERENCES "buku"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_buku_kategori_kategori" FOREIGN KEY ("kategori_id") REFERENCES "kategori"("id") ON DELETE CASCADE
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "buku_kategori";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "anggota";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "buku";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "kategori";`);
  }
}
