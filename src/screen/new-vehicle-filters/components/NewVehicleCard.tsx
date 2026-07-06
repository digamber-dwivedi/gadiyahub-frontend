import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { newCarCardProps } from "../type";
import { BsSpeedometer2 } from "react-icons/bs";
import { PiEngine } from "react-icons/pi";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { useState } from "react";
import { buildVariantComparisonPath } from "@/shared";
import { useVehicleVariantByModelLazyQuery } from "@/redux/services/new_vehicle";

const NewVehicleCard = ({
  id,
  name,
  milage,
  cc,
  minPrice,
  maxPrice,
  imagePath,
  totalVariants,
  emi_StartFrom,
}: newCarCardProps) => {
  const type = "new";

  const [getVariants] = useVehicleVariantByModelLazyQuery();
  const [loadingCompare, setLoadingCompare] = useState(false);

  const handleAddToCompare = async () => {
    setLoadingCompare(true);
    try {
      const res = await getVariants({ id }).unwrap();
      if (res?.data && res.data.length > 0) {
        const variantId = res.data[0].id;
        window.location.href = `${
          APP_ROUTES.COMPARISON
        }/${buildVariantComparisonPath([variantId])}`;
      } else {
        alert("No variants found for this model.");
      }
    } catch (err) {
      console.error("Error fetching variants:", err);
    } finally {
      setLoadingCompare(false);
    }
  };

  return (
    <div
      className={`relative  rounded-2xl border shadow-md overflow-hidden transition duration-300 bg-white border-gray-200`}
    >
      <Link href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(id)}?type=${type}`}>
        <div className="group">
          <div className="w-full overflow-hidden bg-gray-50">
            <CardLazyImage src={imagePath} alt={name} />
          </div>
          <h3 className="px-3 md:px-4 pt-2 text-md sm:text-lg font-bold text-gray-900 truncate group-hover:text-gray-700 transition">
            {name}
          </h3>
        </div>
      </Link>
      {emi_StartFrom && (
        <div className="absolute top-2 left-2 z-10">
          <span className="badge badge-soft badge-sm !bg-white !text-black rounded-full shadow font-medium">
            Emi Start Rs<span className="underline"> {emi_StartFrom}</span>
          </span>
        </div>
      )}
      <div className="py-2 px-3 md:px-4 pt-1">
        <div className="flex justify-between items-center">
          <div className="text-primary font-bold text-sm sm:text-base truncate">
            ₹{formatPrice(minPrice)} - ₹{formatPrice(maxPrice)}
          </div>
          <a
            href={`${APP_ROUTES.GET_ON_ROAD_PRICE(id)}?type=${type}`}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 relative group underline truncate"
          >
            Get on Road price
            <span className="absolute -bottom-0 left-1/2 w-0 h-[2px] bg-blue-700 transition-all group-hover:w-3/6"></span>
            <span className="absolute -bottom-0 right-1/2 w-0 h-[2px] bg-blue-700 transition-all group-hover:w-3/6"></span>
          </a>
        </div>

        <div className="flex justify-between text-sm text-gray-600 pt-2">
          <div className="flex items-center gap-2">
            <BsSpeedometer2 size={17} />
            <span>{milage ?? 0}</span>
          </div>
          <div className="flex items-center gap-2">
            <PiEngine size={17} />
            <span>{cc ?? 0}</span>
          </div>
        </div>

        <div className="flex justify-between gap-2 pt-2">
          <button
            onClick={handleAddToCompare}
            className={`w-1/2 btn btn-sm rounded-xl btn-outline border-primary text-primary hover:bg-primary hover:text-white`}
            disabled={loadingCompare}
          >
            {loadingCompare ? "Loading..." : "Add to compare"}
          </button>
          <Link
            href={`${APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(id)}?type=${type}`}
            className={`w-1/2 btn btn-sm rounded-xl btn-primary`}
          >
            {totalVariants} Variants
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewVehicleCard;
