// Auth Validation — GovProcure
// Zod schemas for validating auth request bodies
// TODO: Implement validation schemas

// import { z } from "zod";

// export const authValidation = {
//   register: z.object({
//     body: z.object({
//       email: z.string().email("Invalid email address"),
//       password: z.string().min(8, "Password must be at least 8 characters"),
//       name: z.string().min(2, "Name must be at least 2 characters"),
//       role: z.enum(["startup", "department"]),
//       // Startup-specific fields
//       companyName: z.string().optional(),
//       dpiitNumber: z.string().optional(),
//       domain: z.array(z.string()).optional(),
//       // Department-specific fields
//       deptName: z.string().optional(),
//       district: z.string().optional(),
//     }),
//   }),

//   login: z.object({
//     body: z.object({
//       email: z.string().email(),
//       password: z.string().min(1),
//     }),
//   }),
// };

export {};
