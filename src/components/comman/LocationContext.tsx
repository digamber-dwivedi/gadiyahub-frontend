
"use client"; // Make sure this is at the top if you're using Next.js App Router
import React, { createContext, useContext, useState, useEffect } from "react";


type LocationContextType = {
  selectedState: { id: number; name: string };
  setSelectedState: (state: { id: number; name: string }) => void;
  selectedDistrict: { id: number; name: string };
  setSelectedDistrict: (district: { id: number; name: string }) => void;
  selectedCity: { id: number; name: string };
  setSelectedCity: (city: { id: number; name: string }) => void;
  openModal: () => void;
};

const LocationContext = createContext<LocationContextType | null>(null);

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useLocation must be used within LocationProvider");
  }
  return context;
};

export const LocationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [selectedState, setSelectedState] = useState<{
    id: number;
    name: string;
  }>({
    id: 0,
    name: "",
  });
  const [selectedDistrict, setSelectedDistrict] = useState<{
    id: number;
    name: string;
  }>({
    id: 0,
    name: "",
  });
  const [selectedCity, setSelectedCity] = useState<{
    id: number;
    name: string;
  }>({
    id: 0,
    name: "",
  });

  // Load values from localStorage (only runs on client)
  useEffect(() => {
    const storedState = localStorage.getItem("selectedState");
    const storedDistrict = localStorage.getItem("selectedDistrict");
    const storedCity = localStorage.getItem("selectedCity");

    if (storedState) setSelectedState(JSON.parse(storedState));
    if (storedDistrict) setSelectedDistrict(JSON.parse(storedDistrict));
    if (storedCity) setSelectedCity(JSON.parse(storedCity));
  }, []);

  const openModal = () => {
    const modal = document.getElementById("location-modal") as HTMLInputElement;
    if (modal) modal.checked = true;
  };

  return (
    <LocationContext.Provider
      value={{
        selectedState,
        setSelectedState: (state) => {
          setSelectedState(state);
          localStorage.setItem("selectedState", JSON.stringify(state));
        },
        selectedDistrict,
        setSelectedDistrict: (district) => {
          setSelectedDistrict(district);
          localStorage.setItem("selectedDistrict", JSON.stringify(district));
        },
        selectedCity,
        setSelectedCity: (city) => {
          setSelectedCity(city);
          localStorage.setItem("selectedCity", JSON.stringify(city));
        },
        openModal,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};
