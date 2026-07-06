"use client";
import React, { useState, useEffect } from "react";
import { TbCurrentLocation } from "react-icons/tb";
import { IoClose, IoLocationSharp } from "react-icons/io5";
import { LuSearch } from "react-icons/lu";
import Image from "next/image";

// ✅ TYPE DEFINITIONS
type RegionType = "North India" | "South India" | "East India" | "West India";

type CityDataType = {
  [key in RegionType]: string[];
};

type ImageCityType = {
  city: string;
  region: RegionType;
  img: any;
};

// ✅ CITY dynmic DATA
const cityData: CityDataType = {
  "North India": [
    "Delhi",
    "Chandigarh",
    "Jaipur",
    "Agra",
    "Lucknow",
    "Varanasi",
    "Dehradun",
    "Amritsar",
  ],
  "South India": ["Bangalore", "Chennai", "Hyderabad"],
  "East India": ["Kolkata", "Bhubaneswar"],
  "West India": ["Mumbai", "Pune"],
};

// ✅ IMAGE static DATA
const imageCities: ImageCityType[] = [
  {
    city: "Delhi",
    region: "North India",
    img: "/assets/images/delhi_location_img.png",
  },
  {
    city: "Mumbai",
    region: "West India",
    img: "/assets/images/mumbai.png",
  },
  {
    city: "Shillong",
    region: "East India",
    img: "/assets/images/shillong_img.png",
  },
  {
    city: "Chennai",
    region: "South India",
    img: "/assets/images/chennai_location.png",
  },
];

export default function Page() {
  const [open, setOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>("Delhi");
  const [activeRegion, setActiveRegion] = useState<RegionType>("North India");
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  const handleSelectCity = (city: string) => {
    setSelectedCity(city);
    setOpen(false);
  };

  const filteredCities = cityData[activeRegion].filter((city) =>
    city.toLowerCase().includes(search.toLowerCase()),
  );

  // ✅ FULLY FIXED LOCATION FUNCTION
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );
          const data = await res.json();

          let city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.county ||
            data.address.state_district ||
            data.address.state;

          if (!city) {
            alert("City not found");
            return;
          }

          // ✅ NORMALIZE CITY NAME
          city = city.toLowerCase();

          if (city.includes("delhi")) city = "Delhi";
          else if (city.includes("mumbai")) city = "Mumbai";
          else if (city.includes("bangalore") || city.includes("bengaluru"))
            city = "Bangalore";
          else if (city.includes("chennai")) city = "Chennai";
          else if (city.includes("kolkata")) city = "Kolkata";
          else if (city.includes("pune")) city = "Pune";
          else if (city.includes("hyderabad")) city = "Hyderabad";
          else if (city.includes("jaipur")) city = "Jaipur";
          else if (city.includes("lucknow")) city = "Lucknow";
          else if (city.includes("agra")) city = "Agra";
          else if (city.includes("amritsar")) city = "Amritsar";
          else if (city.includes("dehradun")) city = "Dehradun";
          else if (city.includes("varanasi")) city = "Varanasi";
          else if (city.includes("chandigarh")) city = "Chandigarh";
          else if (city.includes("bhubaneswar")) city = "Bhubaneswar";
          else {
            city = city.charAt(0).toUpperCase() + city.slice(1);
          }

          setSelectedCity(city);

          // ✅ REGION MATCH
          let foundRegion: RegionType | null = null;

          (Object.keys(cityData) as RegionType[]).forEach((region) => {
            if (
              cityData[region].some(
                (c) => c.toLowerCase() === city.toLowerCase(),
              )
            ) {
              foundRegion = region;
            }
          });

          if (foundRegion) {
            setActiveRegion(foundRegion);
          }

          setOpen(false);
        } catch (err) {
          console.error(err);
          alert("Failed to fetch location");
        }
      },
      () => {
        alert("Location permission denied");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    );
  };

  return (
    <div>
      <div className="w-full max-w-[400px] mx-auto border border-[#E1E8ED] rounded-lg px-3 py-2 flex justify-between items-center gap-2 my-5 sm:my-6">
        <button
          onClick={() => setOpen(true)}
          className="text-black text-sm sm:text-base cursor-pointer"
        >
          {selectedCity}
        </button>

        {/* ✅ CURRENT LOCATION BUTTON */}
        <button
          onClick={detectLocation}
          className="text-gray-600 hover:text-black flex-shrink-0 cursor-pointer"
        >
          <TbCurrentLocation
            size={20}
            className="text-black sm:w-5 sm:h-5 w-4 h-4"
          />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-3">
          <div className="bg-white w-full max-w-xl rounded-xl sm:rounded-2xl p-3 md:p-5 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 -top-4 sm:-top-5 bg-white rounded-full p-1.5 sm:p-3 drop-shadow-lg cursor-pointer"
            >
              <IoClose className="text-base sm:text-2xl" />
            </button>

            {/* SEARCH */}
            <div className="w-full border border-[#E1E8ED] rounded-lg p-2 sm:px-3 sm:py-2 flex items-center gap-2 mt-6">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type City Name..."
                className="flex-1 outline-none bg-transparent text-sm sm:text-base"
              />
              <LuSearch className="text-lg sm:text-base" />
            </div>

            {/* ✅ DETECT LOCATION */}
            <div
              onClick={detectLocation}
              className="flex items-center gap-2 mt-4 text-gray-700 cursor-pointer"
            >
              <IoLocationSharp />
              <span className="max-sm:text-sm">Detect My Location</span>
            </div>

            {/* IMAGE CARDS */}
            <div className="flex gap-3 mt-5 overflow-x-scroll no-scrollbar whitespace-nowrap">
              {imageCities.map((item, index) => (
                <div
                  key={`${item.city}-${index}`}
                  onClick={() => {
                    setActiveRegion(item.region);
                    handleSelectCity(item.city);
                  }}
                  className="relative h-20 min-w-[125px] rounded-lg overflow-hidden cursor-pointer flex-shrink-0 "
                >
                  <Image
                    src={item.img}
                    alt={item.city}
                    fill
                    className="object-cover"
                    sizes="100px"
                    priority
                  />

                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="text-white font-semibold max-sm:text-sm">
                      {item.city}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mt-6 mb-3">
                {activeRegion}
              </h2>

              <div className="no-scrollbar h-60 overflow-y-auto">
                <div className="space-y-3 md:space-y-[14px]">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((city, index) => (
                      <label
                        key={`${city}-${index}`}
                        className="flex items-center gap-2 md:gap-3 border-b border-[#E1E8ED] pb-2 ps-1 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="city"
                          checked={selectedCity === city}
                          onChange={() => handleSelectCity(city)}
                          className="accent-primary cursor-pointer scale-125"
                        />
                        <span className="text-primary text-base md:text-lg font-medium">
                          {city}
                        </span>
                      </label>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm">No city found</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
