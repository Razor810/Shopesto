import snapshot from '@/data/osm-pickup-points.json';

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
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
