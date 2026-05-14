import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { RequestStatus, RequestType } from "./enums";
import { User } from "./User";

@Entity("requests")
export class SupportRequest {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.supportRequests, { onDelete: "CASCADE" })
  student!: User;

  @Column({ type: "enum", enum: RequestType })
  type!: RequestType;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "varchar", nullable: true, length: 255 })
  attachment!: string | null;

  @Column({
    type: "enum",
    enum: RequestStatus,
    default: RequestStatus.PENDING,
  })
  status!: RequestStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}