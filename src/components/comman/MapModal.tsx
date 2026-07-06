"use client";

import React, { useEffect, useState } from "react";

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
  address?: string;
  latitude: string;
  longitude: string;
}

const MapModal: React.FC<MapModalProps> = ({
  isOpen,
  onClose,
  latitude,
  longitude,
}) => {
  const [userLat, setUserLat] = useState<string>("");
  const [userLng, setUserLng] = useState<string>("");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserLat(pos.coords.latitude.toString());
        setUserLng(pos.coords.longitude.toString());
      });
    }
  }, []);

  if (!isOpen) return null;

  const lat = "29.149";
  const long = "75.721";

  const mapSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&z=14&output=embed`;
  // const mapSrc = `https://maps.google.com/maps?q=${lat},${long}&z=14&output=embed`;

  // Google Maps direction link
  const directionLink = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${latitude},${longitude}&travelmode=driving`;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-3xl p-4 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-3">Dealer Location</h2>

        {/* Iframe Map */}
        <iframe
          src={mapSrc}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Navigate Button */}
        {userLat && userLng && (
          <div className="mt-4 flex justify-end">
            <a
              href={directionLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Navigate with Google Maps
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapModal;
