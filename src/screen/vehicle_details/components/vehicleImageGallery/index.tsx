"use client";

import React, { useRef } from "react";
import { CardLazyImage, CustomSwiper } from "@/components/comman";
import { VehicleImageGalleryProps } from "@/types";
import { generateThumbs } from "./utils";
import Thumbnail from "./Thumbnail";
import SkeletonThumb from "./Skeleton";
import { LuArrowBigLeftDash, LuArrowBigRightDash } from "react-icons/lu";

type Props = VehicleImageGalleryProps & {
  isLoading?: boolean;
  categoryName?: string;
};


const VehicleImageGallery: React.FC<Props> = ({
  data,
  show360View = false,
  isLoading = false,
  slug,
  categoryName,
}) => {
  const {
    exteriorImages = [],
    interiorImages = [],
    colorImages = [],
  } = data || {};

  const galleryImages = [...exteriorImages, ...interiorImages];

  const thumbs = generateThumbs(
    exteriorImages,
    interiorImages,
    colorImages,
    show360View,
    slug,
    categoryName || "",
  );
type ImageItem = {
  imagePath: string;
  altText?: string | null;
};
type VehicleImageGalleryProps = {
  data: {
    exteriorImages: ImageItem[];
    interiorImages: ImageItem[];
    colorImages: ImageItem[];
  };
};

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="relative h-fit grid grid-cols-1 xl:grid-cols-[80px_1fr] lg:gap-2 w-full max-w-full">
      {/* ---------------- THUMBNAILS ---------------- */}

      <div className="flex flex-row xl:flex-col justify-start mt-2 xl:mt-0 order-2 xl:order-1 gap-2 xl:w-[70px] sm:px-0 px-2">
        {isLoading
          ? Array(4)
              .fill(0)
              .map((_, i) => <SkeletonThumb key={i} />)
          : thumbs.map((item, i) => (
              <Thumbnail
                key={i}
                src={item.src}
                label={item.label}
                links={item.links}
              />
            ))}
      </div>

      {/* ---------------- MAIN GALLERY ---------------- */}

      <div className="w-full min-w-0 order-1 xl:order-2 aspect-[3/2] relative rounded-lg overflow-hidden border-gray-200 border-2 z-10">    

        {/* LEFT BUTTON */}
        <button
          ref={prevRef}
          className="absolute top-1/2 left-2 z-20 -translate-y-1/2 flex items-center justify-center rounded-full text-white bg-[#20569C] w-7 h-7 md:w-8 md:h-8"
        >
          <LuArrowBigLeftDash />
        </button>

        {/* RIGHT BUTTON */}
        <button
          ref={nextRef}
          className="absolute top-1/2 right-2 z-20 -translate-y-1/2 flex items-center justify-center rounded-full text-white bg-[#20569C] w-7 h-7 md:w-8 md:h-8"
        >
          <LuArrowBigRightDash />
        </button>

        {/* Swiper */}
        {galleryImages.length > 0 ? (
          <CustomSwiper
            navigation
            loading={isLoading}
            breakpoints={{
              300: { slidesPerView: 1, spaceBetween: 10 },
            }}
            data={galleryImages}
            prevRef={prevRef}
            nextRef={nextRef}
            renderSlide={(item: ImageItem, index: number) => (
              <CardLazyImage
                key={index}
                src={item.imagePath}
                isLcp={index === 0}
                responsiveSizes="(max-width: 640px) 300px, (max-width: 1024px) 500px, 700px"
                alt={item.altText || `Vehicle Image ${index + 1}`}
                wrapperClass="w-full rounded-lg h-full"
              />
            )}
          />
        ) : (
          !isLoading && (
            <div className="flex items-center justify-center h-full text-gray-500 text-sm">
              No Images Available
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default VehicleImageGallery;
