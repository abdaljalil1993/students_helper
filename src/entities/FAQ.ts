import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("faqs")
export class FAQ {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "text" })
  question!: string;

  @Column({ type: "text", nullable: true })
  answer!: string | null;

  @Column({ length: 120 })
  category!: string;

  @Column({ default: true })
  isAnswered!: boolean;

  @Column({ type: "varchar", length: 120, nullable: true })
  askedByName!: string | null;

  @Column({ type: "varchar", length: 120, nullable: true })
  answeredByName!: string | null;

  @Column({ type: "datetime", nullable: true })
  answeredAt!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}