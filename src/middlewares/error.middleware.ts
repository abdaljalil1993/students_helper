import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";

export function notFound(req: Request, _res: Response, next: NextFunction) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";

  if (req.accepts("html") && !req.originalUrl.startsWith("/api")) {
    return res.status(statusCode).render("dashboard/error", {
      title: "Error",
      statusCode,
      message,
    });
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
}