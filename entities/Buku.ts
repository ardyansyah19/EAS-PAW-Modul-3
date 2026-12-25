import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Kategori } from "./Kategori.js";

@Entity({ name: "buku" })
export class Buku {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 200 })
  judul: string;

  @Column({ type: "varchar", length: 150 })
  penulis: string;

  @Column({ type: "varchar", length: 50, unique: true })
  isbn: string;

  @Column({ type: "int", default: 0 })
  stok: number;

  @ManyToMany(() => Kategori, { eager: false })
  @JoinTable({
    name: "buku_kategori",
    joinColumn: { name: "buku_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "kategori_id", referencedColumnName: "id" },
  })
  kategori: Kategori[];
}
