"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, MapPin, Camera, Send } from "lucide-react";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
});

export default function HelpDogPage() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [condition, setCondition] = useState<string>("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          alert("Unable to detect location. Please tap on the map to mark the location.");
        }
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) {
      alert("Please mark the location on the map.");
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      alert("Location shared! Nearby helpers have been notified.");
      setIsSubmitting(false);
      // Reset form
      setLocation(null);
      setCondition("");
      setPhoto(null);
      setPhotoPreview("");
      setNote("");
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-4 max-w-4xl mx-auto">
          <Link href="/" className="text-[#2C2C2C] hover:opacity-70">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-semibold text-[#2C2C2C]">
            Help a Dog Nearby
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Map Section */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h2 className="text-lg font-medium text-[#2C2C2C] mb-3">
              Mark the location
            </h2>
            <div className="h-[300px] md:h-[400px] rounded-xl overflow-hidden relative">
              <MapComponent
                location={location}
                onLocationSelect={setLocation}
                interactive={true}
              />
            </div>
            <button
              type="button"
              onClick={handleLocationDetect}
              className="mt-3 flex items-center gap-2 text-[#2C2C2C] hover:opacity-70 transition-opacity"
            >
              <MapPin size={18} />
              <span className="text-sm">Use my current location</span>
            </button>
            {location && (
              <p className="mt-2 text-sm text-gray-600">
                Location marked: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </p>
            )}
          </div>

          {/* Condition Selector */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <label className="block text-lg font-medium text-[#2C2C2C] mb-3">
              Dog condition (optional)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["Injured", "Stray", "Sick", "Unsure"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCondition(condition === opt ? "" : opt)}
                  className={`py-3 px-4 rounded-xl border-2 transition-colors ${
                    condition === opt
                      ? "border-[#2C2C2C] bg-[#2C2C2C] text-white"
                      : "border-gray-200 text-[#2C2C2C] hover:border-gray-300"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Upload */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <label className="block text-lg font-medium text-[#2C2C2C] mb-3">
              Photo (optional)
            </label>
            {photoPreview ? (
              <div className="relative">
                <img
                  src={photoPreview}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPhoto(null);
                    setPhotoPreview("");
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-400 transition-colors">
                <Camera size={48} className="text-gray-400 mb-2" />
                <span className="text-gray-600 text-sm">Tap to upload a photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Note */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <label className="block text-lg font-medium text-[#2C2C2C] mb-3">
              Note (optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add any helpful details..."
              rows={4}
              className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#2C2C2C] resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!location || isSubmitting}
            className="w-full bg-[#2C2C2C] text-white rounded-2xl py-4 px-6 text-center font-medium text-lg hover:bg-[#1a1a1a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Send size={20} />
            {isSubmitting ? "Sharing..." : "Share Location"}
          </button>
        </form>
      </div>
    </main>
  );
}