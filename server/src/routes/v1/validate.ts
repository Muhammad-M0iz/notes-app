import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import asyncHandler from '../../utils/async-handler.js';
import ApiError from '../../utils/api-error.js';

export const validate = asyncHandler(async (req: Request, _res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, 'Validation error', errors.array());
  }
  next();
});

export default validate;
