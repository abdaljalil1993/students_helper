import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { AppointmentStatus } from "./enums";
import { User } from "./User";

@Entity("appointments")
export class Appointment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.studentAppointments, { onDelete: "CASCADE" })
  student!: User;

  @ManyToOne(() => User, (user) => user.staffAppointments, { onDelete: "CASCADE" })
  staff!: User;

  @Column({ type: "datetime" })
  appointmentDate!: Date;

  @Column({ type: "text" })
  reason!: string;

  @Column({
    type: "enum",
    enum: AppointmentStatus,
    default: AppointmentStatus.PENDING,
  })
  status!: AppointmentStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}