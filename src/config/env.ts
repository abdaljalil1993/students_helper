import dotenv from "dotenv";

dotenv.config();

function getEnv(key: string, fallback?: string, allowEmpty = false): string {
  const value = process.env[key] ?? fallback;
  if (value === undefined || (!allowEmpty && value === "")) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export const env = {
  nodeEnv: getEnv("NODE_ENV", "development"),
  port: Number(getEnv("PORT", "5000")),
  dbHost: getEnv("DB_HOST", "localhost"),
  dbPort: Number(getEnv("DB_PORT", "3306")),
  dbUser: getEnv("DB_USER", "root"),
  dbPassword: getEnv("DB_PASSWORD", "", true),
  dbName: getEnv("DB_NAME", "university_support"),
  jwtSecret: getEnv("JWT_SECRET"),
  jwtExpiry: getEnv("JWT_EXPIRES_IN", "1d"),
};