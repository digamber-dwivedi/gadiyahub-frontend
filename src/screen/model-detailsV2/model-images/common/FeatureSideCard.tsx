import Image from "next/image";
import clsx from "clsx";
import type { VehicleFeature } from "../types/Modelimagestypes";

interface Props {
  feature: VehicleFeature;
  active: boolean;
  onClick: () => void;
}

export default function FeatureSideCard({ feature, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        " group overflow-hidden rounded-xl bg-[#efefef] p-3 text-left transition-all duration-500 w-full max-w-[320px] sm:max-w-[478px] h-[300px]",
        active
          ? " border border-primary"
          : "border border-gray-200 hover:border-primary",
      )}
    >
      <div className="relative mb-3 h-[195px] overflow-hidden rounded-lg">
        <Image
          src={feature.image}
          alt={feature.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h4 className=" text-sm  sm:text-base font-semibold">{feature.title}</h4>

      <p className="text-xs sm:text-sm leading-[140%] text-neutral-500">
        {feature.description}
      </p>
    </button>
  );
}
