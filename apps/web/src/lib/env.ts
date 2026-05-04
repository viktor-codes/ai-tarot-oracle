/**
 * Base URL for the FastAPI backend (no trailing slash).
 */
export function getPublicApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL;
  if (raw == null || raw.trim() === "") {
    return "";
  }
  return raw.replace(/\/+$/, "");
}

export function isApiConfigured(): boolean {
  return getPublicApiBaseUrl() !== "";
}
