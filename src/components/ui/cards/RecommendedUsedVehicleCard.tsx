import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { UsedVehicleCardBase } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { FaCalendarAlt, FaCogs, FaGasPump, FaRoad } from "react-icons/fa";
import { useRouter } from "next/navigation";

type Vehicle = {
  id?: string;
  imageUrl?: string | null;
  makerModel?: string | null;
  amount?: number | null;
  odometerReading?: number | null;
  fuelType?: string | null;
  bodyType?: string | null;
  ownerName?: string | null;
  cityName?: string | null;
  stateName?: string | null;
  makerDescription?: string | null;
  manufacturingDateFormatted?: string | number | null;
  description?: string | null;
};

type Props = {
  vehicle: Vehicle;
};

const RecommendedUsedVehicleCard: React.FC<Props> = ({ vehicle }) => {
  const router = useRouter();
  const {
    id,
    imageUrl,
    makerModel,
    amount,
    odometerReading,
    fuelType,
    ownerName,
    makerDescription,
  } = vehicle;

  const title = makerModel ?? "Vehicle";
  const image = imageUrl ?? "/fallback.png";
  const price = Number(amount ?? 0);
  const kms = odometerReading ? `${odometerReading} Kms` : "N/A";
  const handleNavigate = () => {
    if (id) router.push(`${APP_ROUTES.USED_VEHICLE_DETAIL(id)}`);
  };
  return (
    <UsedVehicleCardBase
      image={image}
      title={title}
      link={`${APP_ROUTES.USED_VEHICLE_DETAIL(id ?? "")}`}
    >
      <div className="inline-block text-primary font-bold sm:text-xl text-sm">
        {price > 0 ? `₹${formatPrice(price)}` : "N/A"}
      </div>

      {/* Additional info rows */}
      <div className="text-xs text-gray-600 mt-2 space-y-2">
        <div className="flex justify-between items-center">
          <span className="inline-flex items-center gap-2">
            <FaCalendarAlt /> <span className="font-medium">{ownerName}</span>
          </span>

          <span className="inline-flex items-center gap-2">
            <FaGasPump /> <span className="font-medium">{fuelType}</span>
          </span>
        </div>

        <div className="flex justify-between items-center pt-1">
          <span className="inline-flex items-center gap-2">
            <FaRoad /> <span className="font-medium">{kms}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <FaCogs /> <span className="font-medium">{makerDescription}</span>
          </span>
        </div>
      </div>

      <button
        onClick={handleNavigate}
        className="w-full btn btn-outline btn-primary btn-sm md:btn-md my-2 flex items-center justify-center gap-1"
      >
        View Details <FaArrowRight />
      </button>
    </UsedVehicleCardBase>
  );
};

export default RecommendedUsedVehicleCard;
