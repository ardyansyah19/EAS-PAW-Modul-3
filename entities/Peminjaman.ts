import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Anggota } from "./Anggota.js";
import { Buku } from "./Buku.js";

@Entity({ name: "peminjaman" })
export class Peminjaman {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "tanggal_pinjam", type: "date" })
  tanggalPinjam: string;

  @Column({ name: "tanggal_kembali", type: "date" })
  tanggalKembali: string;

  @Column({ type: "varchar", length: 20, default: "dipinjam" })
  status: string;

  @Column({ name: "anggota_id", type: "int" })
  anggotaId: number;

  @Column({ name: "buku_id", type: "int" })
  bukuId: number;

  @ManyToOne(() => Anggota)
  @JoinColumn({
    name: "anggota_id",
    foreignKeyConstraintName: "FK_peminjaman_anggota",
  })
  anggota: Anggota;

  @ManyToOne(() => Buku)
  @JoinColumn({
    name: "buku_id",
    foreignKeyConstraintName: "FK_peminjaman_buku",
  })
  buku: Buku;
}
