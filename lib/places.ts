/** Server-only helpers for the Google Places API (New). The key never reaches the browser. */
export const PLACES_BASE = "https://places.googleapis.com/v1";

export function placesKey(): string | null {
  return process.env.GOOGLE_MAPS_API_KEY || null;
}

export function notConfigured() {
  return Response.json({ configured: false }, { status: 503 });
}

/** Session tokens tie autocomplete + details into one billed session. Accept only UUID-shaped values. */
export function cleanSessionToken(v: unknown): string | undefined {
  return typeof v === "string" && /^[0-9a-f-]{36}$/i.test(v) ? v : undefined;
}
