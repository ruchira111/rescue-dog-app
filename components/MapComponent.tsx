"use client";

import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./MapStyles.css";

// Fix for default marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface Location {
  lat: number;
  lng: number;
}

interface Helper {
  id: string;
  name: string;
  type: "shelter" | "volunteer";
  location: Location;
}

interface DogMarker {
  id: string;
  location: Location;
  condition?: string;
}

interface MapComponentProps {
  location?: Location | null;
  helpers?: Helper[];
  dogMarkers?: DogMarker[];
  onLocationSelect?: (location: Location) => void;
  onHelperSelect?: (helper: Helper) => void;
  interactive?: boolean;
}

function LocationMarker({
  location,
  onLocationSelect,
}: {
  location?: Location | null;
  onLocationSelect?: (location: Location) => void;
}) {
  const [position, setPosition] = useState<Location | null>(location || null);

  useMapEvents({
    click(e) {
      if (onLocationSelect) {
        const newLocation = { lat: e.latlng.lat, lng: e.latlng.lng };
        setPosition(newLocation);
        onLocationSelect(newLocation);
      }
    },
  });

  useEffect(() => {
    if (location) {
      setPosition(location);
    }
  }, [location]);

  return position ? (
    <Marker position={position}>
      <Popup>Selected location</Popup>
    </Marker>
  ) : null;
}

export default function MapComponent({
  location,
  helpers = [],
  dogMarkers = [],
  onLocationSelect,
  onHelperSelect,
  interactive = false,
}: MapComponentProps) {
  const [center, setCenter] = useState<Location>({ lat: 37.7749, lng: -122.4194 }); // Default to SF
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (location) {
      setCenter(location);
      mapRef.current?.setView([location.lat, location.lng], 15);
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLoc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCenter(userLoc);
        },
        () => {
          // Keep default location
        }
      );
    }
  }, [location]);

  // Custom icons
  const shelterIcon = L.icon({
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  const dogIcon = L.divIcon({
    className: "dog-marker",
    html: `<div style="background-color: #ef4444; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: "100%", width: "100%", zIndex: 1 }}
      className="rounded-xl"
      whenCreated={(map) => {
        mapRef.current = map;
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {interactive && onLocationSelect && (
        <LocationMarker location={location} onLocationSelect={onLocationSelect} />
      )}

      {helpers.map((helper) => (
        <Marker
          key={helper.id}
          position={helper.location}
          icon={shelterIcon}
          eventHandlers={{
            click: () => onHelperSelect?.(helper),
          }}
        >
          <Popup>
            <div>
              <strong>{helper.name}</strong>
              <br />
              <span className="text-sm text-gray-600">
                {helper.type === "shelter" ? "Shelter" : "Volunteer"}
              </span>
            </div>
          </Popup>
        </Marker>
      ))}

      {dogMarkers.map((dog) => (
        <Marker key={dog.id} position={dog.location} icon={dogIcon}>
          <Popup>
            <div>
              <strong>Dog needs help</strong>
              {dog.condition && (
                <>
                  <br />
                  <span className="text-sm text-gray-600">Condition: {dog.condition}</span>
                </>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}