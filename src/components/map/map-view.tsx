"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Structure } from "@/lib/types";

interface MapViewProps {
  structures: Structure[];
  onPinClick?: (structure: Structure) => void;
  selectedId?: string;
  className?: string;
}

export function MapView({ structures, onPinClick, selectedId, className }: MapViewProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn("w-full h-full bg-background flex items-center justify-center", className)}>
        <div className="text-sm text-text-secondary">Chargement de la carte...</div>
      </div>
    );
  }

  return <MapViewInner structures={structures} onPinClick={onPinClick} selectedId={selectedId} className={className} />;
}

function MapViewInner({ structures, onPinClick, selectedId, className }: MapViewProps) {
  const [L, setL] = useState<typeof import("leaflet") | null>(null);
  const [components, setComponents] = useState<{
    MapContainer: typeof import("react-leaflet").MapContainer;
    TileLayer: typeof import("react-leaflet").TileLayer;
    Marker: typeof import("react-leaflet").Marker;
    Popup: typeof import("react-leaflet").Popup;
  } | null>(null);

  useEffect(() => {
    Promise.all([
      import("leaflet"),
      import("react-leaflet"),
    ]).then(([leaflet, rl]) => {
      setL(leaflet);
      setComponents({
        MapContainer: rl.MapContainer,
        TileLayer: rl.TileLayer,
        Marker: rl.Marker,
        Popup: rl.Popup,
      });
    });
  }, []);

  if (!L || !components) {
    return (
      <div className={cn("w-full h-full bg-background flex items-center justify-center", className)}>
        <div className="text-sm text-text-secondary">Chargement de la carte...</div>
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = components;

  const getPinColor = (level: string) => {
    if (level === "low") return "#10B981";
    if (level === "medium") return "#F59E0B";
    return "#EF4444";
  };

  const createIcon = (structure: Structure) => {
    const color = getPinColor(structure.crowdLevel);
    const isSelected = selectedId === structure.id;
    const size = isSelected ? 18 : 14;
    return L.divIcon({
      className: "custom-pin",
      html: `<div style="
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border: 2.5px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        transform: ${isSelected ? "scale(1.3)" : "scale(1)"};
        transition: transform 0.2s ease;
      "></div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
  };

  const center: [number, number] = [48.8566, 2.3522]; // Paris

  return (
    <div className={cn("w-full h-full", className)}>
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        crossOrigin=""
      />
      <MapContainer
        center={center}
        zoom={14}
        style={{ width: "100%", height: "100%" }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {structures.map((s) => (
          <Marker
            key={s.id}
            position={[s.latitude, s.longitude]}
            icon={createIcon(s)}
            eventHandlers={{
              click: () => onPinClick?.(s),
            }}
          >
            <Popup>
              <div className="text-sm font-medium">{s.name}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
