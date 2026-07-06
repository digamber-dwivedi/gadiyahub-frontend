"use client";
import React, { useState } from "react";
import SearchPanel from "./SearchPanel";
import Image from "next/image";
import { MediaItem } from "@/redux/services/content/types";
import { Category } from "@/api-client/used-vehicle/lookups/types";

type Props = {
  desktopImages: MediaItem[];
  categories?: Category[];
};

const DesktopBanner: React.FC<Props> = ({ desktopImages ,categories}) => {
  if (!desktopImages || desktopImages.length === 0) return null;

  const [loaded, setLoaded] = useState<boolean[]>([false]);

  const handleLoad = (index: number) => {
    setLoaded((prev) => {
      const copy = [...prev];
      copy[index] = true;
      return copy;
    });
  };
  return (
    <div className="hidden lg:block relative w-full px-2 py-2">
      <div className="relative w-full overflow-hidden rounded-lg">
        {!loaded[0] && (
          <div className="absolute inset-0 skeleton w-full h-full z-0 rounded-none " />
        )}

        <Image
          src={desktopImages[0].url}
          alt="Desktop Banner"
          width={1920}
          height={600}
          className={`hidden md:block w-full h-auto rounded-lg transition-opacity duration-500 ${
            loaded[0] ? "opacity-100" : "opacity-0"
          }`}
          priority
          fetchPriority="high"
          loading="eager"
          onLoad={() => handleLoad(0)}
        />
      </div>

      {/* Floating Search Panel */}
      <div className="absolute z-10 right-10 top-1/2 transform -translate-y-1/2 max-w-sm w-full bg-white/90 backdrop-blur-md rounded-tl-4xl rounded-br-4xl shadow-xl p-4 border border-white/20">
        <SearchPanel categories={categories} />
      </div>
    </div>
  );
};

export default DesktopBanner;
