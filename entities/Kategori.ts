import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "kategori" })
export class Kategori {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 100, unique: true })
  nama: string;
}
