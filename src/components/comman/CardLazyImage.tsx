"use client";

import { formatAltText } from "@/shared/utils/formatAltText";
import type { ImageItem } from "@/types";
import Image, { ImageProps } from "next/image";
import React, { useState, useRef, useEffect } from "react";

interface LazyImageProps extends Omit<ImageProps, "src"> {
  src: ImageItem | string;
  fallbackSrc?: string;
  className?: string;
  wrapperClass?: string;
  aspectRatio?: string;
  isCardImage?: boolean;
  responsiveSizes?: string | null;
  isLcp?: boolean;
  quality?: number;
}

const CardLazyImage = ({
  fallbackSrc = "/no-image1.jpg",
  className = "",
  wrapperClass = "",
  aspectRatio = "aspect-[3/2]",
  alt = "image",
  src,
  isCardImage = false,
  responsiveSizes = null,
  isLcp = false,
  quality = 70,
  ...props
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(isLcp);

  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isLcp) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "10px",
      },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isLcp]);

  const baseUrl =
    "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images";

  // ✅ ONLY FIX (inline, no structure change)
  const source = hasError
    ? fallbackSrc
    : !src
      ? fallbackSrc
      : (typeof src === "string" ? src : src.imagePath).startsWith("https://")
        ? typeof src === "string"
          ? src
          : src.imagePath
        : (typeof src === "string" ? src : src.imagePath).startsWith(
              "new-vehicle",
            )
          ? `${baseUrl}/${typeof src === "string" ? src : src.imagePath}`
          : `${baseUrl}/new-vehicle/${typeof src === "string" ? src : src.imagePath}`;

  const cardSizes =
    "(max-width: 640px) 130px, (max-width: 1024px) 250px, 270px";

  const sizes = responsiveSizes ?? cardSizes;

  return (
    <div
      ref={ref}
      className={`${
        isCardImage ? "rounded-t-xl" : ""
      } relative w-full overflow-hidden h-full ${aspectRatio} ${wrapperClass}`}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 skeleton w-full h-full z-0" />
      )}

      {isVisible && (
        <Image
          {...props}
          src={source}
          alt={formatAltText(
            typeof src === "object" ? src?.altText || alt : alt,
          )}
          sizes={sizes}
          fill
          quality={quality}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          priority={isLcp}
          loading={isLcp ? "eager" : "lazy"}
          className={`${
            !isCardImage ? "object-cover" : "object-contain"
          } h-full w-full transition-transform duration-300 group-hover:scale-103 ${
            isLoaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
};

export default CardLazyImage;
