import { AxiosError } from 'axios';

import { ERROR_CODES } from '@/constants/error-codes';

import { AppError } from './AppError';

export const handleApiError = (
  error: unknown,
): never => {
  if (error instanceof AxiosError) {
    throw new AppError({
      message:
        error.response?.data?.message ||
        'API Error',

      statusCode:
        error.response?.status,

      errorCode:
        ERROR_CODES.NETWORK_ERROR,
    });
  }

  throw new AppError({
    message: 'Unexpected Error',

    errorCode:
      ERROR_CODES.UNKNOWN_ERROR,
  });
};