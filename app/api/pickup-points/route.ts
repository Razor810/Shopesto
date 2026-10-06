import { pickupPoints } from '@/lib/pickup-points';

function distanceKm(lat: number, lon: number, point: (typeof pickupPoints)[number]) {
  const radians = (value: number) => (value * Math.PI) / 180;
  const a =
    Math.sin(radians(point.latitude - lat) / 2) ** 2 +
    Math.cos(radians(lat)) *
      Math.cos(radians(point.latitude)) *
      Math.sin(radians(point.longitude - lon) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
}

export async function GET(request: Request) {
  const postcode = (new URL(request.url).searchParams.get('postcode') || '')
    .replace(/\s/g, '')
    .toUpperCase();
  if (!/^[1-9][0-9]{3}[A-Z]{2}$/.test(postcode)) {
    return Response.json(
      { error: 'Vul een Nederlandse postcode in, bijvoorbeeld 3572 BC.' },
      { status: 400 },
    );
  }
  try {
    const query = new URLSearchParams({
      q: postcode,
      fq: `type:postcode AND postcode:${postcode}`,
      rows: '1',
    });
    const response = await fetch(
      `https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?${query}`,
      { signal: AbortSignal.timeout(8000), cache: 'no-store' },
    );
    if (!response.ok) throw new Error('PDOK unavailable');
    const data = await response.json();
    const location = data.response?.docs?.[0];
    if (!location)
      return Response.json(
        { error: 'Deze postcode is niet gevonden. Controleer je postcode of kies op provincie.' },
        { status: 404 },
      );
    const match = location.centroide_ll?.match(/^POINT\(([-\d.]+) ([-\d.]+)\)$/);
    if (!match) throw new Error('Invalid coordinates');
    const lon = Number(match[1]),
      lat = Number(match[2]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) throw new Error('Invalid coordinates');
    const points = pickupPoints
      .map((point) => ({ ...point, distance: distanceKm(lat, lon, point) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 6);
    return Response.json({ postcode, city: location.woonplaatsnaam, points });
  } catch {
    return Response.json(
      {
        error:
          'Postcodezoeken is tijdelijk niet beschikbaar. Probeer opnieuw of kies op provincie.',
      },
      { status: 503 },
    );
  }
}
