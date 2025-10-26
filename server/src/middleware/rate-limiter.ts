import rateLimit from 'express-rate-limit';
import ApiError from '../utils/api-error.js';
import { Request, Response } from 'express';

export const createRateLimiter = (maxRequests: number, windowMs: number) => {
  return rateLimit({
    windowMs,
    max: maxRequests,
    message: 'Too many requests, please try again later',
    handler: (req: Request, res: Response) => {
      res.status(429).json({
        success: false,
        message: 'Rate limit exceeded. Maximum 5 requests per 15 minutes.',
        retryAfter: Math.round((req as any).rateLimit?.resetTime ? ((req as any).rateLimit.resetTime - Date.now()) / 1000 : 0)
      });
    }
  });
};

export const aiSummarizationRateLimit = createRateLimiter(5, 15 * 60 * 1000); 
