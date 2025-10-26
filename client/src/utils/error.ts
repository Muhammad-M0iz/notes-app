import axios, { type AxiosError } from 'axios';

export const getErrorMessage = (error: unknown, fallback = 'Something went wrong') => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    const data = axiosError.response?.data;
    const message = data?.message ?? axiosError.message;
    return typeof message === 'string' && message.trim().length > 0 ? message : fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
};
