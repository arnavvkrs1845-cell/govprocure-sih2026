// API Response Helper — GovProcure
// Consistent response formatting for all API endpoints
// TODO: Implement response helper functions

// export function successResponse<T>(data: T, message = "Success", statusCode = 200) {
//   return { success: true, statusCode, message, data };
// }

// export function errorResponse(message: string, statusCode = 500, errors?: any) {
//   return { success: false, statusCode, message, errors };
// }

// export function paginatedResponse<T>(
//   data: T[],
//   total: number,
//   page: number,
//   limit: number
// ) {
//   return {
//     success: true,
//     data,
//     pagination: {
//       total,
//       page,
//       limit,
//       totalPages: Math.ceil(total / limit),
//       hasMore: page * limit < total,
//     },
//   };
// }

export {};
