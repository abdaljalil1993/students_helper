import { app } from "./app";
import { AppDataSource } from "./config/data-source";
import { env } from "./config/env";

async function bootstrap() {
  await AppDataSource.initialize();
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});