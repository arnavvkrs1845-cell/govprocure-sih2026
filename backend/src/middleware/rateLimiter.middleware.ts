// Rate Limiter Middleware — GovProcure
// Prevents API abuse with configurable rate limits
// TODO: Implement rate limiting per route group

// import rateLimit from "express-rate-limit";

// // General API rate limit
// export const rateLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // 100 requests per window
//   message: { success: false, message: "Too many requests, please try again later" },
//   standardHeaders: true,
//   legacyHeaders: false,
// });

// // Stricter limit for auth endpoints
// export const authRateLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 10, // 10 login attempts per 15 min
//   message: { success: false, message: "Too many login attempts" },
// });

export {};
