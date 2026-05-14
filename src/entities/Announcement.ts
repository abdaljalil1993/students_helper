import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AnnouncementAudience, AnnouncementPriority } from "./enums";
import { User } from "./User";

@Entity("announcements")
export class Announcement {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 200 })
  title!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({
    type: "enum",
    enum: AnnouncementAudience,
    default: AnnouncementAudience.ALL,
  })
  targetAudience!: AnnouncementAudience;

  @Column({
    type: "enum",
    enum: AnnouncementPriority,
    default: AnnouncementPriority.MEDIUM,
  })
  priority!: AnnouncementPriority;

  @ManyToOne(() => User, (user) => user.announcements, { onDelete: "SET NULL", nullable: true })
  createdBy!: User | null;

  @CreateDateColumn()
  createdAt!: Date;
}