// Backend TypeScript Types — GovProcure
// Shared types for the backend API
// TODO: Extend Express Request type and define service-layer types

// import { UserRole } from "@prisma/client";

// // Extend Express Request with authenticated user
// declare global {
//   namespace Express {
//     interface Request {
//       user?: {
//         userId: string;
//         role: UserRole;
//         email: string;
//       };
//     }
//   }
// }

// // Service layer types
// export interface PaginationParams {
//   page: number;
//   limit: number;
//   sortBy?: string;
//   sortOrder?: "asc" | "desc";
// }

// export interface SearchParams extends PaginationParams {
//   query?: string;
//   domain?: string[];
//   district?: string;
//   status?: string;
// }

export {};
