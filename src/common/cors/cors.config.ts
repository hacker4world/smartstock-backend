/**
 * Origins allowed to call the API (HTTP and WebSocket).
 *
 * Configured through the comma-separated `CORS_ORIGINS` environment variable,
 * e.g. `CORS_ORIGINS=http://localhost:8081,https://app.example.com`.
 */
export function getAllowedOrigins(): string[] {
  return (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

/**
 * Whether the given origin should be allowed through CORS.
 * Requests without an Origin header (same-origin, curl, mobile apps) are allowed.
 */
export function isOriginAllowed(origin?: string): boolean {
  if (!origin) return true;
  return getAllowedOrigins().includes(origin);
}
