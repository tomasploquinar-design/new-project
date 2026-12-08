import { cleanSessionToken, notConfigured, PLACES_BASE, placesKey } from "@/lib/places";

export interface PlaceSignals {
  placeId: string;
  name: string;
  address: string;
  hasWebsite: boolean;
  rating: number | null;
  reviewCount: number;
  hasHours: boolean;
  hasPhotos: boolean;
  delivery: boolean;
  takeout: boolean;
}

interface GooglePlace {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  regularOpeningHours?: unknown;
  photos?: unknown[];
  delivery?: boolean;
  takeout?: boolean;
}

const FIELDS = [
  "id",
  "displayName",
  "formattedAddress",
  "websiteUri",
  "rating",
  "userRatingCount",
  "regularOpeningHours",
  "photos",
  "delivery",
  "takeout",
].join(",");

/** POST { placeId, sessionToken } → { configured: true, place: PlaceSignals } */
export async function POST(request: Request) {
  const key = placesKey();
  if (!key) return notConfigured();

  const body = (await request.json().catch(() => ({}))) as { placeId?: unknown; sessionToken?: unknown };
  const placeId = typeof body.placeId === "string" && /^[\w-]{10,300}$/.test(body.placeId) ? body.placeId : null;
  if (!placeId) return Response.json({ configured: true, error: "bad_place_id" }, { status: 400 });

  const url = new URL(`${PLACES_BASE}/places/${placeId}`);
  const token = cleanSessionToken(body.sessionToken);
  if (token) url.searchParams.set("sessionToken", token);

  const res = await fetch(url, { headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS } });
  if (!res.ok) {
    console.error("Places details failed", res.status, await res.text());
    return Response.json({ configured: true, error: "lookup_failed" }, { status: 502 });
  }

  const p = (await res.json()) as GooglePlace;
  const place: PlaceSignals = {
    placeId: p.id,
    name: p.displayName?.text ?? "",
    address: p.formattedAddress ?? "",
    hasWebsite: Boolean(p.websiteUri),
    rating: p.rating ?? null,
    reviewCount: p.userRatingCount ?? 0,
    hasHours: Boolean(p.regularOpeningHours),
    hasPhotos: (p.photos?.length ?? 0) > 0,
    delivery: Boolean(p.delivery),
    takeout: Boolean(p.takeout),
  };
  return Response.json({ configured: true, place });
}
