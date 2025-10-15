/**
 * Centralne miejsce dla wszystkich TypeScript types
 * 
 * Export types z Zod schemas
 */

export type { Room, BookingFormData, Booking } from '@/schemas/bookingSchema';

/**
 * Dodatkowe utility types
 */

// API Response wrapper
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

// Loading state helper
export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';

