"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface LazyImageProps extends ImageProps {
  fallbackSrc?: string;
  className?: string;
   responsiveSizes?: string | null; // ⭐ new prop (nullable)
  wrapperClass?: string;
}


const LazyImage = ({
  fallbackSrc = "/no-image1.jpg",
  className = "",
  wrapperClass = "",
  responsiveSizes = null, // ⭐ if not passed → fallback to default sizes
  alt,
  ...props
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const defaultSizes =
    "(max-width: 640px) 300px, " + // Mobile
    "(max-width: 1024px) 400px, " + // Tablet
    "(max-width: 1440px) 500px, " + // Desktop
    "600px"; // Fallback
 const rawSrc = props.src;

const source =
  typeof rawSrc === "string"
    ? rawSrc.startsWith("http")
      ? rawSrc
      : `https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle/${rawSrc}`
    : fallbackSrc;

  return (
    <div className={`relative w-full aspect-[3/2]  ${wrapperClass}`}>
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-base-200 animate-pulse z-10">
          <span className="loading loading-spinner text-primary" />
        </div>
      )}
      <Image
        {...props}
        src={source}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
       // loading="lazy"
        priority
         sizes={responsiveSizes ?? defaultSizes} // ⭐ custom OR default
        fill
        className={`${className} transition-opacity duration-300 w-full object-cover ${
          !isLoaded ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
};

export default LazyImage;
