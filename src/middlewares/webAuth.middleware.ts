import { NextFunction, Request, Response } from "express";
import { NotificationRepository } from "../repositories/NotificationRepository";
import { UserRole } from "../entities/enums";
import { verifyJwt } from "../utils/jwt";

const notificationRepository = new NotificationRepository();

export async function attachCurrentUser(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) {
    res.locals.currentUser = null;
    res.locals.unreadNotificationsCount = 0;
    return next();
  }

  try {
    const payload = verifyJwt(token);
    req.user = payload;
    res.locals.currentUser = payload;
    res.locals.unreadNotificationsCount = await notificationRepository.countUnread(payload.id);
  } catch {
    res.clearCookie("token");
    res.locals.currentUser = null;
    res.locals.unreadNotificationsCount = 0;
  }

  return next();
}

export function requireWebAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    return res.redirect("/auth/login");
  }
  return next();
}

export function requireWebRoles(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).render("dashboard/forbidden", {
        title: "الوصول مرفوض",
      });
    }
    return next();
  };
}