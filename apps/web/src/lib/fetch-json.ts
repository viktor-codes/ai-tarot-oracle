import { ApiUserError, toApiUserError } from "@/src/lib/api-user-error";

export const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;

interface FetchJsonOptions extends Omit<RequestInit, "signal"> {
  timeoutMs?: number;
}

export async function fetchJson<T>(
  url: string,
  options: FetchJsonOptions = {},
): Promise<T> {
  const { timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS, ...init } = options;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...normalizeHeaders(init.headers),
      },
    });

    const text = await response.text();

    if (!response.ok) {
      throw ApiUserError.fromHttpResponse(response.status, text);
    }

    try {
      return JSON.parse(text) as T;
    } catch {
      throw ApiUserError.badJson();
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw ApiUserError.timeout();
    }
    throw toApiUserError(error);
  } finally {
    clearTimeout(timeoutId);
  }
}

function normalizeHeaders(
  headers: HeadersInit | undefined,
): Record<string, string> {
  if (headers == null) {
    return {};
  }
  if (headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }
  if (Array.isArray(headers)) {
    return Object.fromEntries(headers);
  }
  return { ...headers };
}
