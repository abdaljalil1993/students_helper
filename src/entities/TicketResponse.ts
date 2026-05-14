import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Ticket } from "./Ticket";
import { User } from "./User";

@Entity("ticket_responses")
export class TicketResponse {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "text" })
  message!: string;

  @ManyToOne(() => Ticket, (ticket) => ticket.responses, { onDelete: "CASCADE" })
  ticket!: Ticket;

  @ManyToOne(() => User, (user) => user.ticketResponses, { onDelete: "CASCADE" })
  author!: User;

  @CreateDateColumn()
  createdAt!: Date;
}