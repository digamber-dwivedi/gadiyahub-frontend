import Image from "next/image";
import type { GalleryItem } from "../types/Modelimagestypes";

interface GalleryCardProps {
  item: GalleryItem;
  className?: string;
}

const GalleryCard = ({ item, className }: GalleryCardProps) => {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-neutral-100 ${className}`}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="100vw"
        className="object-cover object-center transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer"
      />

      <div className="absolute bottom-2 left-2">
        <span className="bg-white/95 text-[10px] sm:text-xs px-2 py-1 rounded-sm text-neutral-700 shadow">
          {item.title}
        </span>
      </div>
    </div>
  );
};

export default GalleryCard;
