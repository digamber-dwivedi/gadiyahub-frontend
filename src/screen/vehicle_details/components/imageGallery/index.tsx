import React from "react";
import { CardLazyImage } from "@/components/comman";
import ColorBadge from "./ColorBadge";
import { capitalizeWords } from "./utils";
import { ImageGalleryProps } from "./type";

const ImageGallery: React.FC<ImageGalleryProps> = ({
  title,
  images,
  aspectRatio = "aspect-[3/2]",
  showLabel = false,
  isMainHeading = false,
  showColorBadge = false,
  labelKey = "color",
  sizes,
}) => {
  return (
    <div className="sm:p-4 p-1 min-h-[60vh]">
      {isMainHeading ? (
        <h1 className="text-2xl font-bold mb-6">{title}</h1>
      ) : (
        <h2 className="text-2xl font-bold mb-6">{title}</h2>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 w-full">
        {images.map((img, i) => {
          const src = typeof img === "string" ? img : img.imagePath;
          const colorCode = typeof img === "string" ? null : img?.colorCode;
          const label = typeof img === "string" ? null : img[labelKey];
          const alt = typeof img === "string" ? `${title} ${i + 1}` : img.alt || `${title} ${i + 1}`;

          return (
            <div
              key={i}
              className={`relative overflow-hidden group border-2 border-gray-200 rounded-md ${aspectRatio} duration-300`}
            >
              <CardLazyImage
                src={src}
                responsiveSizes={sizes}
                isLcp={i === 0 || i === 1}
                alt={alt}
                aspectRatio={aspectRatio}
              />

              {showColorBadge && colorCode && (
                <ColorBadge colorCode={colorCode} />
              )}

              {showLabel && label && (
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent px-3 py-2">
                  <span className="text-white text-sm font-medium">
                    {capitalizeWords(label)}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ImageGallery;
