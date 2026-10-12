'use client';

import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import type { OsmPickupPoint } from '@/lib/osm-pickup-point';
import { pickupPoints } from '@/lib/pickup-points';

const fallbackPoints: OsmPickupPoint[] = pickupPoints.map((point) => ({
  id: point.id,
  name: point.name,
  address: point.address,
  carrier: 'Demo-afhaalpunt',
  latitude: point.latitude,
  longitude: point.longitude,
}));

const pinUrl =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42"><path d="M16 1C7.7 1 1 7.7 1 16c0 11 15 25 15 25s15-14 15-25C31 7.7 24.3 1 16 1Z" fill="#1e5b43" stroke="white" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="white"/></svg>',
  );

function clusterUrl(count: number) {
  const label = count > 99 ? '99+' : String(count);
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="42" height="42"><circle cx="21" cy="21" r="19" fill="#1e5b43" stroke="white" stroke-width="3"/><text x="21" y="26" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold">${label}</text></svg>`,
    )
  );
}

export function PickupMapLive({
  selected,
  onSelect,
}: {
  selected: OsmPickupPoint | null;
  onSelect: (point: OsmPickupPoint) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const onSelectRef = useRef(onSelect);
  const selectedIdRef = useRef(selected?.id);
  const [points, setPoints] = useState<OsmPickupPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingFallback, setUsingFallback] = useState(true);
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const [nearbyLookup, setNearbyLookup] = useState<{
    id: string;
    address?: string;
    distance?: number;
  } | null>(null);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    selectedIdRef.current = selected?.id;
    for (const [id, marker] of markers.current) {
      marker.getElement()?.classList.toggle('is-selected', id === selected?.id);
    }
  }, [selected]);

  useEffect(() => {
    if (!selected || selected.address !== 'Adres niet vermeld in OpenStreetMap') {
      return;
    }
    const controller = new AbortController();
    const id = selected.id;
    const query = new URLSearchParams({
      lat: String(selected.latitude),
      lon: String(selected.longitude),
    });
    void fetch(`/api/nearby-address?${query}`, { signal: controller.signal })
      .then(async (response) => {
        const data = response.ok ? await response.json() : {};
        if (!controller.signal.aborted) setNearbyLookup({ id, ...data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setNearbyLookup({ id });
      });
    return () => controller.abort();
  }, [selected]);

  useEffect(() => {
    if (!container.current) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let controller: AbortController | undefined;
    let lastBounds = '';
    const currentMarkers = markers.current;

    void import('leaflet').then((L) => {
      if (cancelled || !container.current) return;
      const leafletMap = L.map(container.current, { scrollWheelZoom: false }).setView(
        [52.2, 5.3],
        7,
      );
      map.current = leafletMap;
      setPoints([...fallbackPoints]);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(leafletMap);

      const load = () => {
        const bounds = leafletMap.getBounds();
        const south = Math.max(50.6, bounds.getSouth());
        const west = Math.max(3.2, bounds.getWest());
        const north = Math.min(53.7, bounds.getNorth());
        const east = Math.min(7.3, bounds.getEast());
        if (south >= north || west >= east) {
          controller?.abort();
          lastBounds = '';
          setPoints([]);
          setLoading(false);
          return;
        }
        const params = new URLSearchParams({
          south: String(south),
          west: String(west),
          north: String(north),
          east: String(east),
        });
        const key = [south, west, north, east]
          .map((value, index) => (index < 2 ? Math.floor(value * 4) / 4 : Math.ceil(value * 4) / 4))
          .join(',');
        if (key === lastBounds) return;
        lastBounds = key;
        controller?.abort();
        const requestController = new AbortController();
        controller = requestController;
        setLoading(true);
        setError('');
        void fetch(`/api/osm-pickup-points?${params}`, { signal: requestController.signal })
          .then(async (response) => {
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Punten ophalen mislukt.');
            if (!cancelled) {
              setPoints(data.points);
              setUsingFallback(false);
            }
          })
          .catch((reason: unknown) => {
            if (!cancelled && !(reason instanceof Error && reason.name === 'AbortError')) {
              lastBounds = '';
              setPoints([...fallbackPoints]);
              setUsingFallback(true);
              setError(reason instanceof Error ? reason.message : 'Punten ophalen mislukt.');
            }
          })
          .finally(() => {
            if (!cancelled && !requestController.signal.aborted) setLoading(false);
          });
      };
      const scheduleLoad = () => {
        clearTimeout(timer);
        timer = setTimeout(load, 450);
      };
      leafletMap.on('moveend', scheduleLoad);
      load();
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller?.abort();
      map.current?.remove();
      map.current = null;
      currentMarkers.clear();
    };
  }, []);

  useEffect(() => {
    if (!map.current) return;
    let cancelled = false;
    const currentMarkers = markers.current;
    const leafletMap = map.current;
    void import('leaflet').then((L) => {
      if (cancelled) return;
      const render = () => {
        for (const marker of currentMarkers.values()) marker.remove();
        currentMarkers.clear();
        const groups = new Map<string, OsmPickupPoint[]>();
        for (const point of points) {
          const position = leafletMap.project(
            [point.latitude, point.longitude],
            leafletMap.getZoom(),
          );
          const key = `${Math.floor(position.x / 48)},${Math.floor(position.y / 48)}`;
          const group = groups.get(key) || [];
          group.push(point);
          groups.set(key, group);
        }
        for (const group of groups.values()) {
          if (group.length === 1) {
            const point = group[0];
            const marker = L.marker([point.latitude, point.longitude], {
              icon: L.icon({
                iconUrl: pinUrl,
                className: `pickup-map-pin${point.id === selectedIdRef.current ? ' is-selected' : ''}`,
                iconSize: [32, 40],
                iconAnchor: [16, 40],
              }),
              title: point.name,
            }).addTo(leafletMap);
            marker.bindTooltip(
              point.address === 'Adres niet vermeld in OpenStreetMap'
                ? `${point.name} · Klik voor locatiegegevens`
                : `${point.name} · ${point.address}`,
            );
            marker.on('click', () => {
              setDismissedId(null);
              onSelectRef.current(point);
            });
            currentMarkers.set(point.id, marker);
          } else {
            const latitude = group.reduce((sum, point) => sum + point.latitude, 0) / group.length;
            const longitude = group.reduce((sum, point) => sum + point.longitude, 0) / group.length;
            const marker = L.marker([latitude, longitude], {
              icon: L.icon({
                iconUrl: clusterUrl(group.length),
                iconSize: [42, 42],
                iconAnchor: [21, 21],
              }),
              title: `${group.length} afhaalpunten`,
            }).addTo(leafletMap);
            marker.bindTooltip(`${group.length} afhaalpunten · klik om in te zoomen`);
            marker.on('click', () =>
              leafletMap.setView([latitude, longitude], Math.min(leafletMap.getZoom() + 2, 18)),
            );
            currentMarkers.set(`cluster-${latitude}-${longitude}`, marker);
          }
        }
      };
      leafletMap.on('zoomend', render);
      render();
      cleanupRender = () => leafletMap.off('zoomend', render);
    });
    let cleanupRender: (() => void) | undefined;
    return () => {
      cancelled = true;
      cleanupRender?.();
      for (const marker of currentMarkers.values()) marker.remove();
      currentMarkers.clear();
    };
  }, [points]);

  return (
    <div className="pickup-map-wrap">
      <div ref={container} className="pickup-map" aria-label="Kaart met afhaalpunten" />
      <p className="small pickup-map-status" role="status">
        {error
           ? 'Afhaalpunten tijdelijk niet beschikbaar; je ziet de beperkte demoselectie.'
          : loading && usingFallback
             ? 'Afhaalpunten laden; tijdelijk zie je de demoselectie.'
            : `${points.length} ${usingFallback ? 'demopunten' : 'OpenStreetMap-punten'} in dit kaartgebied.`}
      </p>
      {selected && dismissedId !== selected.id && (
        <div className="pickup-map-selection" role="status">
          <button
            type="button"
            className="pickup-map-selection-close"
            aria-label="Afhaalpuntinformatie sluiten"
            onClick={() => setDismissedId(selected.id)}
          >
            ×
          </button>
          <b>Afhaalpunt op de kaart: {selected.name}</b>
          {selected.address !== 'Adres niet vermeld in OpenStreetMap' ? (
            <span>{selected.address}</span>
          ) : nearbyLookup?.id !== selected.id ? (
            <span>Adres in de buurt opzoeken...</span>
          ) : nearbyLookup.address &&
            nearbyLookup.distance !== undefined &&
            nearbyLookup.distance <= 30 ? (
            <span>
              Adres in de buurt: {nearbyLookup.address} (ongeveer{' '}
              {Math.round(nearbyLookup.distance)} m van de pin; niet bevestigd als afhaaladres)
            </span>
          ) : (
            <span>Geen bevestigd adres beschikbaar voor dit punt.</span>
          )}
          <small>{selected.carrier}</small>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${selected.latitude}%2C${selected.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Bekijk exacte pinlocatie op Google Maps
          </a>
        </div>
      )}
    </div>
  );
}
