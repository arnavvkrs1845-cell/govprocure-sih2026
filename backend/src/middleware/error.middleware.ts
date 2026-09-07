// Error Handler Middleware — GovProcure
// Global error handling with consistent error response format
// TODO: Implement error classes and global handler

// import { Request, Response, NextFunction } from "express";
// import { logger } from "../utils/logger";

// export class AppError extends Error {
//   statusCode: number;
//   isOperational: boolean;
//
//   constructor(message: string, statusCode: number) {
//     super(message);
//     this.statusCode = statusCode;
//     this.isOperational = true;
//     Error.captureStackTrace(this, this.constructor);
//   }
// }

// export class NotFoundError extends AppError {
//   constructor(resource: string) {
//     super(`${resource} not found`, 404);
//   }
// }

// export class UnauthorizedError extends AppError {
//   constructor(message = "Unauthorized") {
//     super(message, 401);
//   }
// }

// export class ForbiddenError extends AppError {
//   constructor(message = "Forbidden") {
//     super(message, 403);
//   }
// }

// export class ValidationError extends AppError {
//   constructor(message: string) {
//     super(message, 422);
//   }
// }

// export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
//   if (err instanceof AppError) {
//     return res.status(err.statusCode).json({
//       success: false,
//       message: err.message,
//     });
//   }
//   logger.error("Unhandled error:", err);
//   return res.status(500).json({
//     success: false,
//     message: "Internal server error",
//   });
// }

export {};
