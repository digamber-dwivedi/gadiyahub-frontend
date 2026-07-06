import React from "react";
import Link from "next/link";
import { CardLazyImage } from "@/components/comman";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { APP_ROUTES } from "@/shared/constants";
import { Vehicle } from "@/types";
interface Props {
  vehicle: Vehicle;
}
const SimilarModelCard: React.FC<Props> = ({ vehicle }) => {
  return (
    <div className="border border-gray-200 hover:border-primary max-w-[320px] rounded-lg p-3 shadow-sm max-sm:flex gap-3 hover:shadow-lg transition-all duration-200 max-sm:w-full">
      <div className="w-48% max-h-30">
        <CardLazyImage
          src={vehicle.imagePath || ""}
          alt={vehicle.name}
          wrapperClass="!h-[unset]"
          className="rounded-md"
        />
      </div>

      <div className="w-[50%]">
        <h3 className="font-semibold text-sm truncate">{vehicle.name}</h3>
        <p className="text-sm text-primary">
          {" "}
          ₹{vehicle.minPrice ? formatPrice(vehicle.minPrice) : "X.xxLac"}
        </p>

        <Link
          href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
            vehicle.categoryName,
            vehicle.slug
          )}
          className="btn btn-primary btn-outline h-fit py-[6px] rounded-full sm:w-full !text-sm font-medium mt-2"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};
export default SimilarModelCard;
