import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { UserRole } from "./enums";
import { Ticket } from "./Ticket";
import { TicketResponse } from "./TicketResponse";
import { Appointment } from "./Appointment";
import { SupportRequest } from "./SupportRequest";
import { Notification } from "./Notification";
import { Announcement } from "./Announcement";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 120 })
  fullName!: string;

  @Column({ unique: true, length: 150 })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role!: UserRole;

  @Column({ type: "varchar", nullable: true, length: 120 })
  department!: string | null;

  @Column({ default: true })
  isActive!: boolean;

  @OneToMany(() => Ticket, (ticket) => ticket.createdBy)
  createdTickets!: Ticket[];

  @OneToMany(() => Ticket, (ticket) => ticket.assignedTo)
  assignedTickets!: Ticket[];

  @OneToMany(() => TicketResponse, (response) => response.author)
  ticketResponses!: TicketResponse[];

  @OneToMany(() => Appointment, (appointment) => appointment.student)
  studentAppointments!: Appointment[];

  @OneToMany(() => Appointment, (appointment) => appointment.staff)
  staffAppointments!: Appointment[];

  @OneToMany(() => SupportRequest, (request) => request.student)
  supportRequests!: SupportRequest[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications!: Notification[];

  @OneToMany(() => Announcement, (announcement) => announcement.createdBy)
  announcements!: Announcement[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}