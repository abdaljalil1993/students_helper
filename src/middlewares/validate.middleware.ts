import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";

export function requireFields(fields: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const missing = fields.filter((field) => {
      const value = req.body[field];
      return value === undefined || value === null || value === "";
    });

    if (missing.length > 0) {
      return next(new ApiError(400, `Missing required fields: ${missing.join(", ")}`));
    }

    return next();
  };
}