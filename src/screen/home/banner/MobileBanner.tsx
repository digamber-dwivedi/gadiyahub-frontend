"use client";
import React, { useState } from "react";
import Image from "next/image";
import { MediaItem } from "@/redux/services/content/types";

type Props = {
  mobileImages: MediaItem[];
};

const MobileBanner: React.FC<Props> = ({ mobileImages }) => {
  if (!mobileImages || mobileImages.length === 0) return null;
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="block lg:hidden w-full px-2">
      <div className="relative w-full overflow-hidden rounded-md">
        {!loaded && (
          <div className="absolute inset-0 skeleton w-full h-full z-0 rounded-none" />
        )}
        <Image
          src={mobileImages[3].url}
          alt="Mobile Banner"
          width={800}
          height={400}
          className={` w-full h-auto rounded-md transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          fetchPriority="auto"
          loading="lazy"
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
};

export default MobileBanner;
