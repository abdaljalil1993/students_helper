import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./env";
import { User } from "../entities/User";
import { Ticket } from "../entities/Ticket";
import { TicketResponse } from "../entities/TicketResponse";
import { FAQ } from "../entities/FAQ";
import { Appointment } from "../entities/Appointment";
import { SupportRequest } from "../entities/SupportRequest";
import { Announcement } from "../entities/Announcement";
import { Notification } from "../entities/Notification";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: env.dbHost,
  port: env.dbPort,
  username: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,
  entities: [
    User,
    Ticket,
    TicketResponse,
    FAQ,
    Appointment,
    SupportRequest,
    Announcement,
    Notification,
  ],
  synchronize: true,
  logging: false,
});