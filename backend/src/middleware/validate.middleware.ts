// Validation Middleware — GovProcure
// Validates request body/params/query using Zod schemas
// TODO: Implement Zod validation middleware

// import { Request, Response, NextFunction } from "express";
// import { ZodSchema } from "zod";

// export function validate(schema: ZodSchema) {
//   return (req: Request, res: Response, next: NextFunction) => {
//     const result = schema.safeParse({
//       body: req.body,
//       query: req.query,
//       params: req.params,
//     });
//     if (!result.success) {
//       return res.status(422).json({
//         success: false,
//         message: "Validation failed",
//         errors: result.error.flatten().fieldErrors,
//       });
//     }
//     next();
//   };
// }

export {};
