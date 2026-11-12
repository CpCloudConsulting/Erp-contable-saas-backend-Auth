export interface FunctionalErrorOptions {
  code: string;
  message: string;
  statusCode?: number;
  details?: unknown;
}

export class FunctionalError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly details?: unknown;
  public readonly isOperational = true;

  constructor({
    code,
    message,
    statusCode = 400,
    details,
  }: FunctionalErrorOptions) {
    super(message);

    this.name = 'FunctionalError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, this.constructor);
  }
}