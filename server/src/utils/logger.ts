import winston from "winston";

const { combine, timestamp, json, errors, splat, colorize, printf } = winston.format;

const logger = winston.createLogger({
  level: "info", 
  format: combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), 
    errors({ stack: true }),
    splat() 
  ),

  transports: [
    new winston.transports.Console({
      format: combine(
        colorize(),
        printf(({ level, message, timestamp }) => {
          return `${timestamp} ${level}: ${message}`;
        })
      ),
    }),

    new winston.transports.File({
      filename: "error.log",
      level: "error",
      format: json(), 
    }),

    new winston.transports.File({
      filename: "combined.log",
      format: json(), 
    }),
  ],
});

export default logger;