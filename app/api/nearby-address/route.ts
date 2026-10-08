const cache = new Map<string, { expires: number; address: string; distance: number }>();

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const lat = Number(params.get('lat'));
  const lon = Number(params.get('lon'));
  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < 50.6 ||
    lat > 53.7 ||
    lon < 3.2 ||
    lon > 7.3
  ) {
    return Response.json({ error: 'Ongeldige locatie.' }, { status: 400 });
  }
  const key = `${lat.toFixed(5)},${lon.toFixed(5)}`;
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) {
    return Response.json({ address: cached.address, distance: cached.distance });
  }

  try {
    const query = new URLSearchParams({
      lat: String(lat),
      lon: String(lon),
      rows: '1',
      type: 'adres',
    });
    const response = await fetch(
      `https://api.pdok.nl/bzk/locatieserver/search/v3_1/reverse?${query}`,
      {
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw new Error('PDOK unavailable');
    const data = (await response.json()) as {
      response?: { docs?: Array<{ weergavenaam?: string; afstand?: number }> };
    };
    const nearest = data.response?.docs?.[0];
    if (!nearest?.weergavenaam || typeof nearest.afstand !== 'number') {
      return Response.json({ error: 'Geen adres in de buurt gevonden.' }, { status: 404 });
    }
    if (cache.size >= 500) cache.delete(cache.keys().next().value!);
    cache.set(key, {
      address: nearest.weergavenaam,
      distance: nearest.afstand,
      expires: Date.now() + 24 * 60 * 60 * 1000,
    });
    return Response.json({ address: nearest.weergavenaam, distance: nearest.afstand });
  } catch {
    return Response.json(
      { error: 'Adres opzoeken is tijdelijk niet beschikbaar.' },
      { status: 503 },
    );
  }
}
