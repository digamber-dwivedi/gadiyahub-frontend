import React from "react";
import Link from "next/link";
import { CardLazyImageUsed, CustomSwiper } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";

interface ThumbnailProps {
  src?: string;
  label: string;
  links?: string;
}

const Thumbnail = ({ src, label, links }: ThumbnailProps) => (
  <div className="relative cursor-pointer w-20 xl:h-17 sm:h-15 h-12 rounded-md overflow-hidden border-2 border-gray-500 bg-gray-300">
    <Link href={links || ""}>
      <CardLazyImageUsed
        src={src}
        alt={label}
        className="w-full h-full object-cover opacity-30"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-center px-2 text-center">
        <span className="text-white font-semibold text-xs sm:text-[13px]">
          {label}
        </span>
      </div>
    </Link>
  </div>
);

export default function ImageGallery({
  images,
  id,
  videoUrl,
}: {
  images?: string[];
  id: string;
  videoUrl?: string;
}) {
  const totalImages = images?.length || 0;
  const thumbImg = images?.[0];

  // Thumbs array
  const thumbs = [
    {
      src: thumbImg,
      label: `${totalImages} Images`,
      links: APP_ROUTES.USED_VEHICLE_DETAIL_IMAGES(id),
    },
    videoUrl && {
      src: thumbImg,
      label: "Video",
      links: APP_ROUTES.USED_VEHICLE_DETAIL_IMAGES(id) + "?tab=video",
    },

    // Static Buyer Expert thumb
    {
      src: thumbImg,
      label: "Buyer Expert",
      links: APP_ROUTES.NEWVEHICLEGUIDE,
    },

    // Static RTO thumb
    {
      src: thumbImg,
      label: "RTO Info",
      links: APP_ROUTES.RTA_INFORMATION,
    },
  ].filter(Boolean);

  return (
    <div className="relative w-full h-fit grid grid-cols-1 xl:grid-cols-[80px_1fr] lg:gap-2 max-w-full">
      {/* Thumbnails */}
      <div className="flex flex-row xl:flex-col justify-start mt-2 xl:mt-0 z-10 order-2 xl:order-1 gap-2 xl:max-w-[70px]">
        {thumbs.map((item: any, i) => (
          <Thumbnail
            key={i}
            src={item.src}
            label={item.label}
            links={item.links}
          />
        ))}
      </div>

      {/* Main Slider */}
      <div className="w-full min-w-0 order-1 xl:order-2 aspect-[3/2] relative rounded-lg overflow-visible border-gray-300 border-2 z-10">
        <CustomSwiper
          breakpoints={{ 300: { slidesPerView: 1, spaceBetween: 10 } }}
          data={images || []}
          renderSlide={(item: string, index: number) => (
            <CardLazyImageUsed
              src={item}
              alt={`Car Image`}
              className="w-full 2xl:h-[420px] lg:h-[370px] md:h-[320px] sm:h-[380px] min-[450px]:h-[320px] h-[230px] object-cover"
            />
          )}
        />
      </div>
    </div>
  );
}
