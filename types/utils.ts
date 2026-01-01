export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: any[];
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  errors?: any;
  stack?: string;
}