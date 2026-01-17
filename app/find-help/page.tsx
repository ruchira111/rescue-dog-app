"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, MapPin, Phone, Mail } from "lucide-react";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
});

interface Helper {
  id: string;
  name: string;
  type: "shelter" | "volunteer";
  location: { lat: number; lng: number };
  phone?: string;
  email?: string;
}

interface DogMarker {
  id: string;
  location: { lat: number; lng: number };
  condition?: string;
}

export default function FindHelpPage() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedHelper, setSelectedHelper] = useState<Helper | null>(null);

  // Mock data - in production, this would come from an API
  const [helpers] = useState<Helper[]>([
    {
      id: "1",
      name: "Happy Tails Animal Shelter",
      type: "shelter",
      location: { lat: 37.7749, lng: -122.4194 },
      phone: "(555) 123-4567",
      email: "info@happytails.org",
    },
    {
      id: "2",
      name: "Sarah's Rescue",
      type: "volunteer",
      location: { lat: 37.7849, lng: -122.4094 },
      phone: "(555) 234-5678",
    },
  ]);

  const [dogMarkers] = useState<DogMarker[]>([
    {
      id: "dog1",
      location: { lat: 37.7649, lng: -122.4294 },
      condition: "Injured",
    },
  ]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // Default to San Francisco if location access denied
          setUserLocation({ lat: 37.7749, lng: -122.4194 });
        }
      );
    } else {
      setUserLocation({ lat: 37.7749, lng: -122.4194 });
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-4 max-w-4xl mx-auto">
          <Link href="/" className="text-[#2C2C2C] hover:opacity-70">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-semibold text-[#2C2C2C]">
            Find Help Around You
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-6">
        {/* Map Section */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <div className="h-[500px] md:h-[600px] rounded-xl overflow-hidden">
            {userLocation && (
              <MapComponent
                location={userLocation}
                helpers={helpers}
                dogMarkers={dogMarkers}
                onHelperSelect={setSelectedHelper}
                interactive={true}
              />
            )}
          </div>
        </div>

        {/* Helper List */}
        <div className="space-y-4 mb-6">
          <h2 className="text-lg font-semibold text-[#2C2C2C]">Nearby Helpers</h2>
          {helpers.map((helper) => (
            <div
              key={helper.id}
              className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedHelper(helper)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={16} className="text-gray-500" />
                    <h3 className="font-medium text-[#2C2C2C]">{helper.name}</h3>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {helper.type === "shelter" ? "Shelter" : "Volunteer"}
                    </span>
                  </div>
                  {helper.phone && (
                    <a
                      href={`tel:${helper.phone}`}
                      className="text-sm text-gray-600 flex items-center gap-1 mt-1 hover:text-[#2C2C2C]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Phone size={14} />
                      {helper.phone}
                    </a>
                  )}
                  {helper.email && (
                    <a
                      href={`mailto:${helper.email}`}
                      className="text-sm text-gray-600 flex items-center gap-1 mt-1 hover:text-[#2C2C2C]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Mail size={14} />
                      {helper.email}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Dog Markers */}
        {dogMarkers.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[#2C2C2C]">Dogs Needing Help</h2>
            {dogMarkers.map((dog) => (
              <div
                key={dog.id}
                className="bg-white rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-red-500" />
                  <div>
                    <p className="font-medium text-[#2C2C2C]">
                      Dog needs help nearby
                    </p>
                    {dog.condition && (
                      <p className="text-sm text-gray-600">Condition: {dog.condition}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}