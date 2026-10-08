'use client';

import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import type { pickupPoints } from '@/lib/pickup-points';

type Point = (typeof pickupPoints)[number] & { distance?: number };

export function PickupMap({
  points,
  selectedId,
  onSelect,
}: {
  points: Point[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const markers = useRef(new Map<string, Marker>());
  const selectedIdRef = useRef(selectedId);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    if (!container.current) return;
    let cancelled = false;
    let activeMap: LeafletMap | null = null;
    const currentMarkers = markers.current;

    void import('leaflet').then((L) => {
      if (cancelled || !container.current) return;
      activeMap = L.map(container.current, { scrollWheelZoom: false });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(activeMap);
      const bounds = L.latLngBounds([]);
      currentMarkers.clear();
      for (const point of points) {
        const position = L.latLng(point.latitude, point.longitude);
        bounds.extend(position);
        const marker = L.marker(position, {
          icon: L.divIcon({
            className: 'pickup-map-pin',
            html: `<span class="pickup-map-pin-inner${point.id === selectedIdRef.current ? ' is-selected' : ''}"></span>`,
            iconSize: [32, 40],
            iconAnchor: [16, 40],
          }),
          title: point.name,
          keyboard: true,
        }).addTo(activeMap);
        currentMarkers.set(point.id, marker);
        marker.bindTooltip(`${point.name} · ${point.address}`);
        marker.on('click', () => onSelectRef.current(point.id));
      }
      if (bounds.isValid()) activeMap.fitBounds(bounds, { padding: [35, 35], maxZoom: 14 });
    });

    return () => {
      cancelled = true;
      activeMap?.remove();
      currentMarkers.clear();
    };
  }, [points]);

  useEffect(() => {
    for (const [id, marker] of markers.current) {
      marker.getElement()?.querySelector('.pickup-map-pin-inner')?.classList.toggle('is-selected', id === selectedId);
    }
  }, [selectedId, points]);

  const selected = points.find((point) => point.id === selectedId);
  return (
    <div className="pickup-map-wrap">
      <div ref={container} className="pickup-map" aria-label="Kaart met afhaalpunten" />
      {selected && (
        <div className="pickup-map-selection" role="status">
          <b>Gekozen afhaalpunt: {selected.name}</b>
          <span>{selected.address}</span>
          {typeof selected.distance === 'number' && (
            <small>
              {selected.distance.toLocaleString('nl-NL', { maximumFractionDigits: 1 })} km
              hemelsbreed
            </small>
          )}
        </div>
      )}
    </div>
  );
}
