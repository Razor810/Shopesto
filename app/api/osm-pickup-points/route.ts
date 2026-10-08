import type { OsmPickupPoint } from '@/lib/osm-pickup-point';

type OsmElement = {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

const cache = new Map<string, { expires: number; points: OsmPickupPoint[] }>();

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const values = ['south', 'west', 'north', 'east'].map((key) => Number(params.get(key)));
  const [south, west, north, east] = values;
  if (
    values.some((value) => !Number.isFinite(value)) ||
    south >= north ||
    west >= east ||
    south < 49 ||
    north > 55 ||
    west < 2 ||
    east > 9 ||
    (north - south) * (east - west) > 25
  ) {
    return Response.json({ error: 'Ongeldig kaartgebied.' }, { status: 400 });
  }

  // Rond naar buiten af zodat nabijgelegen kaartbewegingen dezelfde cache gebruiken.
  const bbox = [
    Math.floor(south * 4) / 4,
    Math.floor(west * 4) / 4,
    Math.ceil(north * 4) / 4,
    Math.ceil(east * 4) / 4,
  ].join(',');
  const cached = cache.get(bbox);
  if (cached && cached.expires > Date.now()) return Response.json({ points: cached.points });

  const query = `[out:json][timeout:40];area["ISO3166-1"="NL"]["admin_level"="2"]->.nl;(nwr["amenity"="parcel_locker"]["parcel_pickup"!="no"](area.nl)(${bbox});nwr["post_office:parcel_pickup"]["post_office:parcel_pickup"!="no"](area.nl)(${bbox});nwr["post_office:parcel_to"]["post_office:parcel_to"!="no"](area.nl)(${bbox}););out center tags;`;

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
        'User-Agent': 'ShopestoDemo/1.0 (https://shopesto.vercel.app)',
      },
      body: new URLSearchParams({ data: query }),
      signal: AbortSignal.timeout(55000),
    });
    if (!response.ok) throw new Error(`Overpass ${response.status}`);
    const data = (await response.json()) as { elements?: OsmElement[] };
    const points = (data.elements || []).flatMap((element) => {
      const lat = element.lat ?? element.center?.lat;
      const lon = element.lon ?? element.center?.lon;
      if (lat === undefined || lon === undefined) return [];
      const tags = element.tags || {};
      const street = [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' ');
      const city = [tags['addr:postcode'], tags['addr:city']].filter(Boolean).join(' ');
      return [
        {
          id: `${element.type}-${element.id}`,
          name: tags.name || tags.brand || tags.operator || 'Pakketafhaalpunt',
          address:
            [street, city].filter(Boolean).join(', ') || 'Adres niet vermeld in OpenStreetMap',
          carrier:
            tags['post_office:brand'] || tags.brand || tags.operator || 'Vervoerder onbekend',
          latitude: lat,
          longitude: lon,
        },
      ];
    });
    if (cache.size >= 64) cache.delete(cache.keys().next().value!);
    cache.set(bbox, { points, expires: Date.now() + 6 * 60 * 60 * 1000 });
    return Response.json({ points });
  } catch {
    return Response.json(
      { error: 'OpenStreetMap-punten zijn tijdelijk niet beschikbaar. Probeer het opnieuw.' },
      { status: 503 },
    );
  }
}
