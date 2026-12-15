import "server-only";
import { env } from "@/lib/config/env";
import { ApiError } from "@/lib/errors";
import { logger } from "@/lib/logger";
import type { ApiRequestOptions, ApiResponse } from "./types";

async function request<T>(
  method: string,
  endpoint: string,
  body?: unknown,
  { params, token, headers, ...init }: ApiRequestOptions = {},
): Promise<T> {
  const url = new URL(`${env.API_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`);
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }

  const requestHeaders = new Headers(headers);
  requestHeaders.set("Accept", "application/json");
  if (token) requestHeaders.set("Authorization", `Bearer ${token}`);
  const isForm = body instanceof FormData;
  if (body !== undefined && !isForm) requestHeaders.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(env.API_TIMEOUT),
      ...init,
      method,
      headers: requestHeaders,
      body: isForm ? body : body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    logger.error("API unreachable", { method, path: url.pathname });
    throw new ApiError("Unable to reach the API server", 0, error);
  }

  const result = (await response.json().catch(() => null)) as ApiResponse<T> | null;

  console.log(result)

  if (!response.ok || !result?.success) {
    logger.warn("API rejected request", { method, path: url.pathname, status: response.status });
    throw new ApiError(result?.message ?? "Request failed", response.status, result);
  }

  return result.data;
}

/** Every method returns the `data` field of the API response. */
export const api = {
  get: <T>(url: string, options?: ApiRequestOptions) => request<T>("GET", url, undefined, options),
  post: <T>(url: string, body?: unknown, options?: ApiRequestOptions) => request<T>("POST", url, body, options),
  put: <T>(url: string, body?: unknown, options?: ApiRequestOptions) => request<T>("PUT", url, body, options),
  patch: <T>(url: string, body?: unknown, options?: ApiRequestOptions) => request<T>("PATCH", url, body, options),
  delete: <T>(url: string, options?: ApiRequestOptions) => request<T>("DELETE", url, undefined, options),
};
