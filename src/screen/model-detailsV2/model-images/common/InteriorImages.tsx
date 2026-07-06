"use client";

import Link from "next/link";
import { IoIosArrowDroprightCircle } from "react-icons/io";

import GalleryCard from "./GalleryCard";
import type { GalleryItem } from "../types/Modelimagestypes";

interface InteriorImagesProps {
  title: string;
  /** Mapped interior images from the API response (absolute URLs) */
  images: Array<{ imagePath: string; alt: string }>;
}

const InteriorImages = ({ title, images }: InteriorImagesProps) => {
  if (!images.length) return null;

  // Map API images → GalleryItem shape expected by GalleryCard
  const galleryItems: GalleryItem[] = images.map((img, i) => ({
    id: i + 1,
    title: img.alt,
    image: img.imagePath,
  }));

  const [hero, topRight, middleRight, ...remaining] = galleryItems;
  // Show up to 3 images in the bottom row
  const bottomRow = remaining.slice(0, 3);

  return (
    <section className="w-full">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Top Section: 2 stacked thumbnails left + hero right (mirrored vs exterior) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {topRight && (
            <GalleryCard item={topRight} className="h-[300px] lg:h-[280px]" />
          )}
          {middleRight && (
            <GalleryCard
              item={middleRight}
              className="h-[300px] lg:h-[210px]"
            />
          )}
        </div>

        {hero && (
          <div className="lg:col-span-7">
            <GalleryCard
              item={hero}
              className="h-[300px] sm:h-[420px] lg:h-[500px]"
            />
          </div>
        )}

        {/* Bottom Section: up to 3 equal-width images */}
        {bottomRow.map((item) => (
          <div
            key={item.id}
            className={
              bottomRow.length === 1
                ? "lg:col-span-12"
                : bottomRow.length === 2
                  ? "lg:col-span-6"
                  : "lg:col-span-4"
            }
          >
            <GalleryCard item={item} className="h-[300px] sm:h-[350px]" />
          </div>
        ))}
      </div>

      <Link href="#" className="w-full flex justify-end mt-5">
        <button className="text-primary text-sm font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2">
          View All ({images.length}) Interior Images
          <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
        </button>
      </Link>
    </section>
  );
};

export default InteriorImages;
