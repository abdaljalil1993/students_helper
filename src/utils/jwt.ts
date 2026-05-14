import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { UserRole } from "../entities/enums";

export type JwtPayload = {
  id: number;
  role: UserRole;
  email: string;
};

export function signJwt(payload: JwtPayload): string {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiry,
  } as jwt.SignOptions);
}

export function verifyJwt(token: string): JwtPayload {
  return jwt.verify(token, env.jwtSecret) as JwtPayload;
}