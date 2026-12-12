import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowUpRight, List, Map as MapIcon } from 'lucide-react';
import SightingsList from '@/components/map/SightingsList';
import { sightings } from '@/data';
import { SightingLocation } from '@/types/map';

const markerIcon = (active: boolean) =>
  L.divIcon({
    className: `sighting-marker${active ? ' is-active' : ''}`,
    html: '<span class="ring"></span><span class="dot"></span>',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });

const ICONS = { idle: markerIcon(false), active: markerIcon(true) };

const MapPage: React.FC = () => {
  const [view, setView] = useState<'map' | 'list'>('map');
  const [map, setMap] = useState<L.Map | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  const markers = useRef<Record<number, L.Marker | null>>({});

  // Leaflet measures its container on mount; re-measure after it was hidden (mobile list view).
  useEffect(() => {
    if (view === 'map') map?.invalidateSize();
  }, [view, map]);

  const focus = (s: SightingLocation) => {
    setActiveId(s.id);
    setView('map');
    if (!map) return;
    const [lng, lat] = s.coordinates;
    requestAnimationFrame(() => {
      map.invalidateSize();
      map.once('moveend', () => markers.current[s.id]?.openPopup());
      map.flyTo([lat, lng], 6, { duration: 1.2 });
    });
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Community map</p>
          <h1 className="mt-1 text-3xl font-bold">Sightings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {sightings.length} eclipse photos shared from around the world.
          </p>
        </div>
        <div className="segmented lg:hidden" role="group" aria-label="View">
          <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')}>
            <MapIcon className="h-4 w-4" /> Map
          </button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            <List className="h-4 w-4" /> List
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div
          className={`glass relative overflow-hidden p-0 ${view === 'list' ? 'hidden lg:block' : ''}`}
        >
          <MapContainer
            ref={setMap}
            center={[30, -40]}
            zoom={2}
            minZoom={2}
            worldCopyJump
            scrollWheelZoom
            className="h-[62vh] w-full lg:h-[calc(100vh-200px)] lg:min-h-[520px]"
          >
            <TileLayer
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {sightings.map((s) => (
              <Marker
                key={s.id}
                position={[s.coordinates[1], s.coordinates[0]]}
                icon={s.id === activeId ? ICONS.active : ICONS.idle}
                ref={(m) => {
                  markers.current[s.id] = m;
                }}
                eventHandlers={{ click: () => setActiveId(s.id) }}
              >
                <Popup>
                  <img src={s.image} alt="" className="h-28 w-full object-cover" />
                  <div className="space-y-1 p-3">
                    <p className="text-sm font-semibold">{s.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.location} · {s.date}
                    </p>
                    <Link
                      to={`/post/${s.postId}`}
                      className="!mt-2 inline-flex items-center gap-1 text-xs font-semibold !text-primary"
                    >
                      View post <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <aside className={view === 'map' ? 'hidden lg:block' : ''}>
          <div className="glass p-3 lg:sticky lg:top-8 lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto">
            <p className="eyebrow px-2 pb-2 pt-1">Recent sightings</p>
            <SightingsList sightings={sightings} activeId={activeId} onSelect={focus} />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default MapPage;
