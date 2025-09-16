import { Injectable, Logger, LoggerService } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

@Injectable()
export class CustomLoggerService extends Logger {
  private readonly winstonLogger: LoggerService;

  constructor() {
    super();
    this.winstonLogger = WinstonModule.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
      ),
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple(),
          ),
        }),
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
        }),
        new winston.transports.File({ filename: 'logs/combined.log' }),
      ],
    });
  }

  log(message: string, context?: string) {
    this.winstonLogger.log(message, context);
  }

  error(message: string, trace?: string, context?: string) {
    this.winstonLogger.error(message, trace, context);
  }

  warn(message: string, context?: string) {
    this.winstonLogger.warn(message, context);
  }

  debug(message: string, context?: string) {
    const maybeAnyLogger = this.winstonLogger as unknown as {
      debug?: (message: string, context?: string) => void;
    };
    if (typeof maybeAnyLogger.debug === 'function') {
      maybeAnyLogger.debug(message, context);
    } else {
      super.debug(message, context);
    }
  }
}
