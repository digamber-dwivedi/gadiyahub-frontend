"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";

interface ImageWrapperProps extends Omit<ImageProps, "src"> {
  src: string | null | undefined;
  fallbackSrc?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  sizes?: string;
}

const ImageWrapper: React.FC<ImageWrapperProps> = ({
  src,
  fallbackSrc = "/avatar.png",
  width,
  height,
  fill,
  className,
  alt,
  sizes,
  ...rest
}) => {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);

  return (
    <Image
      {...rest}
      src={imgSrc}
      alt={alt || "image"}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      sizes={sizes}
      className={className}
      onError={() => {
        if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
      }}
    />
  );
};

export default ImageWrapper;
