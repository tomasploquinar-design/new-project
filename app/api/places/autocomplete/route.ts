import { cleanSessionToken, notConfigured, PLACES_BASE, placesKey } from "@/lib/places";

export interface PlaceSuggestion {
  placeId: string;
  name: string;
  address: string;
}

interface GoogleAutocomplete {
  suggestions?: {
    placePrediction?: {
      placeId: string;
      text?: { text: string };
      structuredFormat?: { mainText?: { text: string }; secondaryText?: { text: string } };
    };
  }[];
}

/** POST { input, sessionToken } → { configured: true, suggestions: PlaceSuggestion[] } */
export async function POST(request: Request) {
  const key = placesKey();
  if (!key) return notConfigured();

  const body = (await request.json().catch(() => ({}))) as { input?: unknown; sessionToken?: unknown };
  const input = typeof body.input === "string" ? body.input.trim().slice(0, 100) : "";
  if (input.length < 2) return Response.json({ configured: true, suggestions: [] });

  const res = await fetch(`${PLACES_BASE}/places:autocomplete`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key },
    body: JSON.stringify({
      input,
      sessionToken: cleanSessionToken(body.sessionToken),
      // Businesses only (no street addresses), US for now.
      includedPrimaryTypes: ["establishment"],
      includedRegionCodes: ["us"],
    }),
  });

  if (!res.ok) {
    console.error("Places autocomplete failed", res.status, await res.text());
    return Response.json({ configured: true, error: "lookup_failed", suggestions: [] }, { status: 502 });
  }

  const data = (await res.json()) as GoogleAutocomplete;
  const suggestions: PlaceSuggestion[] = (data.suggestions ?? [])
    .map((s) => s.placePrediction)
    .filter((p): p is NonNullable<typeof p> => Boolean(p?.placeId))
    .slice(0, 6)
    .map((p) => ({
      placeId: p.placeId,
      name: p.structuredFormat?.mainText?.text ?? p.text?.text ?? "",
      address: p.structuredFormat?.secondaryText?.text ?? "",
    }));

  return Response.json({ configured: true, suggestions });
}
