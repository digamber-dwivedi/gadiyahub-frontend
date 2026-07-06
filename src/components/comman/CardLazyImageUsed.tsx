"use client";
import Image, { ImageProps } from "next/image";
import React, { useState } from "react";

interface LazyImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallbackSrc?: string;
  className?: string;
  wrapperClass?: string;
  aspectRatio?: string;
  isCardImage?: boolean;
}

const DEFAULT_MEDIA_BASE =
  "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/";

const CardLazyImageUsed = ({
  fallbackSrc = "/no-image1.jpg",
  className = "",
  wrapperClass = "",
  aspectRatio = "aspect-[3/2]",
  alt = "image",
  src,
  isCardImage = false,
  priority,
  ...props
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const MEDIA_BASE =
    (typeof process !== "undefined" && DEFAULT_MEDIA_BASE) ||
    DEFAULT_MEDIA_BASE;

  const buildSource = (raw?: string | null): string => {
    if (!raw) return fallbackSrc;
    const s = raw.trim();
    if (/^(https?:)?\/\//i.test(s)) return s;
    const base = MEDIA_BASE.replace(/\/+$/, "");
    const path = s.replace(/^\/+/, "");
    return `${base}/${path}`;
  };

  const source = !hasError ? buildSource(src ?? null) : fallbackSrc;

  return (
    <div
      className={`
        ${isCardImage ? "rounded-t-xl" : ""}
        relative w-full overflow-hidden h-full
        ${aspectRatio}
        ${wrapperClass}
      `}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 skeleton w-full h-full z-0 rounded-none" />
      )}

      <Image
        {...props}
        src={source}
        alt={alt || "image"}
        // ✅ Only one of these is applied
        {...(priority ? { priority: true } : { loading: "lazy" })}
        sizes="700px"
        fill
        onLoad={() => {
          setIsLoaded(true);
          setHasError(false);
        }}
        onError={() => {
          setHasError(true);
          setIsLoaded(false);
        }}
        className={`${className}
          ${isCardImage ? "object-contain" : "object-cover"}
          h-full w-full transition-transform duration-300 group-hover:scale-103
          ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

export default CardLazyImageUsed;
