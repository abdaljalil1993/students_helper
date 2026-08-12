import express from "express";
import path from "path";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import expressLayouts from "express-ejs-layouts";
import routes from "./routes";
import webRoutes from "./routes/web.routes";
import { flashMiddleware } from "./middlewares/flash.middleware";
import { errorHandler, notFound } from "./middlewares/error.middleware";
import { toArabicLabel } from "./utils/displayLabels";

export const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layouts/main");
app.use(expressLayouts);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "https://cdn.jsdelivr.net"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
        imgSrc: ["'self'", "data:"],
        fontSrc: ["'self'", "https://cdn.jsdelivr.net"],
      },
    },
  })
);
app.use(cors());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 500,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(flashMiddleware);
app.use((_req, res, next) => {
  res.locals.tLabel = toArabicLabel;
  next();
});
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({ success: true, message: "واجهة برمجة نظام الدعم تعمل بنجاح" });
});

app.use(webRoutes);
app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);