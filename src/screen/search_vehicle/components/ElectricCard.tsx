import React from "react";
import Link from "next/link";
import { CiHeart } from "react-icons/ci";
import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { ElectricCardProps } from "../type";

const ElectricCard: React.FC<ElectricCardProps> = ({ vehicle }) => {
  const { slug, categoryName, name = "Electric Vehicle" } = vehicle;
  const type = "electric";

  const min = (vehicle?.minPrice / 100000).toFixed(2);
  const max = (vehicle?.maxPrice || 0 / 100000).toFixed(2);

  return (
    <div className="relative bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
      <Link
        href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName || "", slug)}?type=${type}`}
        className="block relative"
      >
        <div className="w-full overflow-hidden">
          <CardLazyImage
            src={vehicle?.imagePath || "/default.jpg"}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-3 right-3 bg-white rounded-full p-1 shadow hover:bg-gray-100">
          <CiHeart size={20} className="text-red-500" />
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{name}</h3>
        <p className="text-primary font-semibold"> ₹{min}L - ₹{max}L</p>
        <div className="flex gap-2 pt-2">
          <Link
            href={`${APP_ROUTES.COMPARISON}?modelId=${slug}`}
            className="w-1/2 text-sm text-center font-medium py-1.5 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
          >
            Compare
          </Link>
          <Link
            href={`${APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(categoryName || "", slug)}?type=${type}`}
            className="w-1/2 text-sm text-center font-medium py-1.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
          >
            {vehicle?.totalVariants} Variants
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ElectricCard;
