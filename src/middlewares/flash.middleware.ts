import { NextFunction, Request, Response } from "express";

export function flashMiddleware(req: Request, res: Response, next: NextFunction) {
  const success = req.cookies?.flash_success;
  const error = req.cookies?.flash_error;

  res.locals.flash = {
    success: success ? String(success) : null,
    error: error ? String(error) : null,
  };

  if (success) {
    res.clearCookie("flash_success");
  }
  if (error) {
    res.clearCookie("flash_error");
  }

  return next();
}

export function setFlashSuccess(res: Response, message: string) {
  res.cookie("flash_success", message, {
    httpOnly: true,
    sameSite: "lax",
  });
}

export function setFlashError(res: Response, message: string) {
  res.cookie("flash_error", message, {
    httpOnly: true,
    sameSite: "lax",
  });
}