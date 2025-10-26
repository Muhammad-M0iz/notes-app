import morgan from 'morgan';
import type { RequestHandler } from 'express';
import logger from '../utils/logger.js';

// Stream morgan logs through winston
const stream = {
  write: (message: string) => {
    logger.info(message.trim());
  },
};

// Skip http logging during test
const skip = () => process.env.NODE_ENV === 'test';

const requestLogger = (): RequestHandler => {
  const format = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
  return morgan(format, { stream, skip });
};

export default requestLogger;
