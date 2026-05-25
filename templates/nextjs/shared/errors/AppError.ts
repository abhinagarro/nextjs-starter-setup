import { ErrorResponse } from './types';

export class AppError extends Error {
  statusCode?: number;

  errorCode?: string;

  constructor({
    message,
    statusCode,
    errorCode,
  }: ErrorResponse) {
    super(message);

    this.name = 'AppError';

    this.statusCode = statusCode;

    this.errorCode = errorCode;
  }
}