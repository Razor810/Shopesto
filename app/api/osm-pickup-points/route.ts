import snapshot from '@/data/osm-pickup-points.json';

const postcodeCache = new Map<string, { latitude: number; longitude: number; expires: number }>();

function normalizeSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function distanceInMeters(
  firstLatitude: number,
  firstLongitude: number,
  secondLatitude: number,
  secondLongitude: number,
) {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDelta = radians(secondLatitude - firstLatitude);
  const longitudeDelta = radians(secondLongitude - firstLongitude);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(radians(firstLatitude)) *
      Math.cos(radians(secondLatitude)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 6_371_000 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

async function findPostcodeCoordinates(postcode: string) {
  const cached = postcodeCache.get(postcode);
  if (cached && cached.expires > Date.now()) return cached;

  const params = new URLSearchParams({
    q: `postcode:${postcode.toUpperCase()}`,
    fq: 'type:postcode',
    rows: '1',
  });
  const response = await fetch(`https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?${params}`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Postcode opzoeken is tijdelijk niet beschikbaar.');

  const data = (await response.json()) as {
    response?: { docs?: Array<{ centroide_ll?: string }> };
  };
  const match = data.response?.docs?.[0]?.centroide_ll?.match(/^POINT\(([-\d.]+) ([-\d.]+)\)$/);
  if (!match) return null;

  const longitude = Number(match[1]);
  const latitude = Number(match[2]);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;

  const coordinates = { latitude, longitude, expires: Date.now() + 24 * 60 * 60 * 1000 };
  if (postcodeCache.size >= 500) postcodeCache.delete(postcodeCache.keys().next().value!);
  postcodeCache.set(postcode, coordinates);
  return coordinates;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q');
  if (query !== null) {
    const normalizedQuery = normalizeSearch(query);
    const carrier = params.get('carrier') ?? 'postnl';
    if (normalizedQuery.length < 3 || query.length > 100 || !['postnl', 'all'].includes(carrier)) {
      return Response.json({ error: 'Ongeldige zoekopdracht.' }, { status: 400 });
    }

    const matches = snapshot.points.filter(
      (point) =>
        (carrier === 'all' || point.carrier.toLowerCase().includes('postnl')) &&
        normalizeSearch(`${point.name} ${point.address}`).includes(normalizedQuery),
    );
    if (!matches.length && /^\d{4}[a-z]{2}$/.test(normalizedQuery)) {
      try {
        const coordinates = await findPostcodeCoordinates(normalizedQuery);
        if (!coordinates)
          return Response.json({ points: [], total: 0, updatedAt: snapshot.updatedAt });

        const nearbyMatches = snapshot.points
          .filter((point) => carrier === 'all' || point.carrier.toLowerCase().includes('postnl'))
          .map((point) => ({
            point,
            distance: distanceInMeters(
              coordinates.latitude,
              coordinates.longitude,
              point.latitude,
              point.longitude,
            ),
          }))
          .filter((match) => match.distance <= 5000)
          .sort((first, second) => first.distance - second.distance);

        return Response.json({
          points: nearbyMatches.slice(0, 8).map((match) => match.point),
          total: nearbyMatches.length,
          updatedAt: snapshot.updatedAt,
        });
      } catch {
        return Response.json(
          { error: 'Postcode opzoeken is tijdelijk niet beschikbaar.' },
          { status: 503 },
        );
      }
    }

    const points = matches
      .sort(
        (first, second) =>
          Number(!normalizeSearch(`${first.address} ${first.name}`).startsWith(normalizedQuery)) -
          Number(!normalizeSearch(`${second.address} ${second.name}`).startsWith(normalizedQuery)),
      )
      .slice(0, 8);

    return Response.json({ points, total: matches.length, updatedAt: snapshot.updatedAt });
  }

  const keys = ['south', 'west', 'north', 'east'];
  const values = keys.map((key) => Number(params.get(key)));
  const [south, west, north, east] = values;
  if (
    keys.some((key) => !params.has(key)) ||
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

  const points = snapshot.points.filter(
    (point) =>
      point.latitude >= south &&
      point.latitude <= north &&
      point.longitude >= west &&
      point.longitude <= east,
  );

  return Response.json({ points, updatedAt: snapshot.updatedAt });
}
