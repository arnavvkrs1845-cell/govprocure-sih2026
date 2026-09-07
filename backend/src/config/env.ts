// Environment Configuration — GovProcure
// Validates and exports environment variables using Zod
// TODO: Implement env validation with Zod schema

// import { z } from "zod";
// import dotenv from "dotenv";

// dotenv.config();

// const envSchema = z.object({
//   NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
//   PORT: z.coerce.number().default(5000),
//   DATABASE_URL: z.string().url(),
//   REDIS_URL: z.string().url(),
//   JWT_SECRET: z.string().min(32),
//   JWT_EXPIRES_IN: z.string().default("7d"),
//   JWT_REFRESH_SECRET: z.string().min(32),
//   JWT_REFRESH_EXPIRES_IN: z.string().default("30d"),
//   CORS_ORIGIN: z.string().default("http://localhost:3000"),
//   SMTP_HOST: z.string().optional(),
//   SMTP_PORT: z.coerce.number().optional(),
//   SMTP_USER: z.string().optional(),
//   SMTP_PASS: z.string().optional(),
//   AI_SERVICE_URL: z.string().url().default("http://localhost:8000"),
//   MEILISEARCH_HOST: z.string().url().default("http://localhost:7700"),
//   MEILISEARCH_API_KEY: z.string().default("masterKey"),
// });

// export const env = envSchema.parse(process.env);

export {};
