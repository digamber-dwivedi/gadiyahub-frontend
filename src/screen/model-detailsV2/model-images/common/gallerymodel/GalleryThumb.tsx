"use client";

import Image from "next/image";
import type { VehicleGalleryImage } from "../../types/Modelimagestypes";

interface Props {
  item: VehicleGalleryImage;
  active: boolean;
  onClick: () => void;
}

export default function GalleryThumb({ item, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
      relative
      h-[70px]
      w-[120px]
      overflow-hidden
      rounded-md
      border
      transition-all
      duration-300
       flex-shrink-0 no-scrollbar
      ${active ? "border-white ring-2 ring-white" : "border-zinc-700"}
    `}
    >
      <Image fill src={item.image} alt={item.title} className="object-cover" />
    </button>
  );
}
