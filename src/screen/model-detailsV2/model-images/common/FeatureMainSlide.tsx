import Image from "next/image";
import type { VehicleFeature } from "../types/Modelimagestypes";

interface Props {
  feature: VehicleFeature;
}

export default function FeatureMainSlide({ feature }: Props) {
  return (
    <div className="relative h-full w-full min-w-full overflow-hidden rounded-lg rounded-sm:xl">
      <Image
        src={feature.image}
        alt={feature.title}
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      <div className="absolute bottom-6 sm:bottom-8 left-4 sm:left-8 z-20 max-w-lg text-white">
        <div className="mb-3 h-[3px] w-12 bg-white" />

        <h3 className=" text-lg sm:text-xl font-semibold">{feature.title}</h3>

        <p className="text-sm leading-[140%] text-white/80 pb-4">
          {feature.description}
        </p>
      </div>
    </div>
  );
}
