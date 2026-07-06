import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MediaItem } from "@/redux/services/content/types";
import { APP_ROUTES } from "@/shared/constants";

type Props = {
  vehicleTypeImages: MediaItem[];
};

const getVehicleTitle = (mediaKey = "") => {
  const key = mediaKey.toLowerCase();
  if (key.includes("new")) return "New";
  if (key.includes("used")) return "Used";
  if (key.includes("electric")) return "Electric";
  if (key.includes("sell")) return "Sell";
  return "Sell";
};

const VehicleTypeList: React.FC<Props> = ({ vehicleTypeImages }) => {
  return (
    <div className="px-2 mt-2 lg:hidden">
      <div className="flex sm:gap-3 gap-1 items-center justify-between overflow-auto no-scrollbar">
        {vehicleTypeImages.map((vehicle, index) => {
          const title = getVehicleTitle(vehicle.mediaKey);
          const link =
            title === "New"
              ? `${APP_ROUTES.BRAND("cars")}`
              : title === "Used"
                ? `${APP_ROUTES.USED_VEHICLES}`
                : title === "Electric"
                  ? `${APP_ROUTES.BRAND("electric-cars")}`
                  : title === "Sell"
                    ? `${APP_ROUTES.SELL_VEHICLE}`
                    : "#";

          const key = `${vehicle.mediaKey ?? "vt"}-${index}`;

          return (
            <Link
              href={link}
              key={key}
              aria-label={`${title} vehicle type`}
              className="flex flex-col items-center  w-full rounded-2xl border-3 border-r-primary/80 border-t-primary/80  border-b-secondary/50 border-l-secondary/50 shadow-sm hover:shadow-md transition-shadow p-1"
            >
              <h2 className="font-semibold text-sm sm:text-base text-primary text-center">
                {title}
              </h2>
              <div className=" rounded-lg overflow-hidden min-w-[70px] sm:w-[90px] w-full  sm:h-[70px] h-[60px] bg-white flex items-center justify-center">
                <Image
                  src={vehicle.url || "/placeholder.png"}
                  alt={vehicle.altText || title}
                  width={120}
                  height={120}
                  className="object-contain"
                  quality={70}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default VehicleTypeList;
