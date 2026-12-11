export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiRequestOptions extends Omit<RequestInit, "body" | "method"> {
  params?: Record<string, string | number | boolean | undefined | null>;
  token?: string;
}
