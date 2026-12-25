import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "anggota" })
export class Anggota {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 150 })
  nama: string;

  @Column({ type: "varchar", length: 150, unique: true })
  email: string;

  @Column({ type: "varchar", length: 255 })
  password: string;

  @Column({ type: "text", nullable: true })
  alamat: string | null;
}
