import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/api-error.js';
import ApiResponse from '../utils/api-response.js';
import logger from '../utils/logger.js';

// Global error handling middleware
const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  let status = 500;
  let message = 'Internal Server Error';
  let details: any = null;

  if (err instanceof ApiError) {
    status = err.statusCode;
    message = err.message;
    details = err.errors?.length ? err.errors : null;
  } else if (err && typeof err === 'object' && 'message' in (err as any)) {
    message = (err as any).message || message;
  }

  logger.error(`${status} - ${message}`);

  const payload = new ApiResponse(status, details as any, message);
  return res.status(status).json(payload);
};

export default errorHandler;
