import { CardLazyImage } from "@/components/comman";
import { formatPrice } from "@/shared/utils/FormatPrice";
import Link from "next/link";
import { GiGearStickPattern } from "react-icons/gi";
import { LuFuel } from "react-icons/lu";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

type VehicleOverviewProps = {
  imageUrl: string;
  name: string;
  price: string;
  CC?: string;
  Milage?: string;
  linkToDetails: string;
};

export default function VehicleOverview({
  imageUrl,
  name,
  price,
  CC,
  Milage,
  linkToDetails,
}: VehicleOverviewProps) {
  return (
    <div className="relative rounded-xl mb-0 p-2 border border-gray-300 overflow-hidden shadow-md  items-center w-full">
      <CardLazyImage
        src={imageUrl}
        alt={name}
        className="rounded-xl w-full h-full object-cover"
      />
      <div className="p-2">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {name}
        </h3>
        <div className="text-primary font-bold text-sm sm:text-base truncate">
          {price}
        </div>

        {CC && Milage && (
          <div className="flex gap-6 mt-2 text-sm text-gray-600">
            <span className="flex items-center truncate gap-1">
              <LuFuel />
              {CC}
            </span>
            <span className="flex items-center truncate gap-1">
              <GiGearStickPattern />
              {Milage}
            </span>
          </div>
        )}

        <div className="mt-2 flex gap-3 max-sm:hidden">
          <Link href={linkToDetails} className="w-full">
            <span className="btn btn-primary btn-outline rounded-full truncate text-sm px-4 py-2 flex items-center gap-1">
              View details <MdKeyboardDoubleArrowRight size={18} />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
