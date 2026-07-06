"use client";

import Image, { ImageProps } from "next/image";
import React, { useState } from "react";

interface AppImageProps extends Omit<ImageProps, "alt"> {
  alt: string;
  wrapperClassName?: string;
  skeletonClassName?: string;
}

export default function AppImage({
  alt,
  className,
  wrapperClassName,
  skeletonClassName,
  onLoad,
  ...props
}: AppImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {isLoading && (
        <div
          className={`
            absolute inset-0 animate-pulse  rounded-inherit bg-gray-200
          ${skeletonClassName}
          `}
        />
      )}

      <Image
        {...props}
        alt={alt}
        className={`
          transition-opacity duration-300
         ${isLoading ? "opacity-0" : "opacity-100"}
          ${className}
        `}
        onLoad={(e) => {
          setIsLoading(false);
          onLoad?.(e);
        }}
      />
    </div>
  );
}
