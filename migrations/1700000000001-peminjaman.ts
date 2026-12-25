import type { MigrationInterface, QueryRunner } from "typeorm";

export class Peminjaman1700000000001 implements MigrationInterface {
  name = "Peminjaman1700000000001";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "peminjaman" (
        "id" SERIAL PRIMARY KEY,
        "tanggal_pinjam" date NOT NULL,
        "tanggal_kembali" date NOT NULL,
        "status" character varying(20) NOT NULL DEFAULT 'dipinjam',
        "anggota_id" integer NOT NULL,
        "buku_id" integer NOT NULL,
        CONSTRAINT "FK_peminjaman_anggota" FOREIGN KEY ("anggota_id") REFERENCES "anggota"("id"),
        CONSTRAINT "FK_peminjaman_buku" FOREIGN KEY ("buku_id") REFERENCES "buku"("id")
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "peminjaman";`);
  }
}
