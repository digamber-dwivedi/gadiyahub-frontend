"use client";

import Image from "next/image";

interface Props {
  vehicle: {
    image: string;
    title: string;
  };
}

export default function MainImageSlide({ vehicle }: Props) {
  return (
    <div className="relative h-[650px] w-full overflow-hidden rounded-2xl">
      <Image
        src={vehicle.image}
        alt={vehicle.title}
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}
