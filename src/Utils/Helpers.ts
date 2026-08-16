import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { STORAGE_KEYS } from '../Constants';
import { Storage } from './Storage';

/**
 * Merge classnames cleanly with Tailwind CSS
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Get active auth token from local storage
 */
export function getToken(): string | null {
  return Storage.getItem(STORAGE_KEYS.TOKEN);
}

/**
 * Extract clean error message string from caught error objects
 */
export function ErrorMessage(error: any): string {
  if (typeof error === 'string') return error;
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.message) return error.message;
  return 'An unexpected error occurred. Please try again.';
}
