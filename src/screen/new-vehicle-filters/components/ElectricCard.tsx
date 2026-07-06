import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { ElectricCarCardProps } from "../../electric-vehicle-filter/type";

const ElectricCard = ({
  id,
  categoryName,
  slug,
  name,
  minPrice,
  maxPrice,
  imagePath,
  totalVariants,
  emi_StartFrom,
}: ElectricCarCardProps) => {
  const min = (minPrice / 100000).toFixed(2);
  const max = (maxPrice / 100000).toFixed(2);

  const type = "electric";

  return (
    <div className="relative bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <Link
        href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName, slug)}?type=${type}`}
        className="block relative"
      >
        <div className="w-full overflow-hidden">
          <CardLazyImage
            src={imagePath}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>
      {emi_StartFrom && (
        <div className="absolute top-2 left-2 z-10">
          <span className="badge badge-soft badge-sm !bg-white !text-black rounded-full shadow font-medium">
            Emi Start Rs<span className="underline"> {emi_StartFrom}</span>
          </span>
        </div>
      )}
      {/* Car Details */}
      <div className="px-4 py-2 flex flex-col gap-1">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {name}
        </h3>
        <p className="text-primary font-semibold">
          ₹{min}L - ₹{max}L
          <span className="text-xs text-gray-500 block">Ex-showroom Price</span>
        </p>

        <div className="flex gap-2 pt-3">
          <Link
            href={`${APP_ROUTES.COMPARISON}?modelId=${id}`}
            className="w-1/2 text-sm text-center font-medium py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-300"
          >
            Compare
          </Link>
          <Link
            href={`${APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(categoryName, slug)}?type=${type}`}
            className="w-1/2 text-sm text-center font-medium py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all duration-300"
          >
            {totalVariants} Variants
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ElectricCard;
