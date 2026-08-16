export type MuiNotificationType = 'success' | 'info' | 'warning' | 'error';

export interface Params {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  [key: string]: any;
}

export type FilterKeyType = 'financial-years' | 'branch' | 'date-range' | 'status';

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CombinedErrorResponse {
  status?: number;
  message: string;
  errors?: Record<string, string[]>;
}

export interface AppQueryOptions<T> {
  enabled?: boolean;
  refetchOnWindowFocus?: boolean;
  staleTime?: number;
  gcTime?: number;
  retry?: number | boolean;
  initialData?: T | (() => T);
  [key: string]: any;
}

export interface DropdownOption<V = string | number> {
  label: string;
  value: V;
  disabled?: boolean;
}

export interface UploadResponse {
  url: string;
  filename: string;
  mimetype: string;
  size: number;
}
