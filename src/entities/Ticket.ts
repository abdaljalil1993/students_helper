import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { TicketCategory, TicketStatus } from "./enums";
import { User } from "./User";
import { TicketResponse } from "./TicketResponse";

@Entity("tickets")
export class Ticket {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 200 })
  title!: string;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "enum", enum: TicketCategory })
  category!: TicketCategory;

  @Column({
    type: "enum",
    enum: TicketStatus,
    default: TicketStatus.OPEN,
  })
  status!: TicketStatus;

  @ManyToOne(() => User, (user) => user.createdTickets, { onDelete: "CASCADE" })
  createdBy!: User;

  @ManyToOne(() => User, (user) => user.assignedTickets, { nullable: true })
  assignedTo!: User | null;

  @OneToMany(() => TicketResponse, (response) => response.ticket)
  responses!: TicketResponse[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}