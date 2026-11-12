import {
  type Request,
  type Response,
  type NextFunction,
} from 'express';
import { FunctionalError } from '../../shared/errors/FunctionalError';

export class ErrorController {
  static handle(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    if (res.headersSent) {
      next(error);
      return;
    }

    const isFunctional = error instanceof FunctionalError;

    const statusCode = isFunctional
      ? error.statusCode
      : 500;

    const code = isFunctional
      ? error.code
      : 'INTERNAL_SERVER_ERROR';

    const message = isFunctional
      ? error.message
      : 'Ha ocurrido un error interno en el servidor.';

    if (!isFunctional || statusCode >= 500) {
      console.error({
        name: error instanceof Error ? error.name : 'UnknownError',
        message: error instanceof Error
          ? error.message
          : String(error),
        method: req.method,
        path: req.originalUrl,
      });
    }

    res.status(statusCode).json({
      success: false,
      error: {
        code,
        message,
        ...(isFunctional && error.details !== undefined
          ? { details: error.details }
          : {}),
      },
    });
  }
}