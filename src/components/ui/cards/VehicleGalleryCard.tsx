import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Link from "next/link";
import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { VehicleGallery } from "@/types/vehicle";
import { texts } from "@/shared/ui-texts/texts";


type Props = {
  group: VehicleGallery[];
};

const VehicleGalleryCard = ({ group }: Props) => {
  return group.length === 1 ? (
    <div className="relative group overflow-hidden cursor-pointer rounded-md">
      <div className="md:h-81 sm:h-70 h-60">
        <CardLazyImage
          src={group[0].imagePath}
          alt={group[0].name}
          responsiveSizes={
            "(max-width: 640px) 200px, (max-width: 1024px) 250px, 250px"
          }
        />
      </div>
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex flex-col items-center justify-center text-white px-4 text-center">
        <h3 className="text-lg font-semibold mb-1 truncate">{group[0].name}</h3>
        <Link
          href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
            group[0].categoryName || "",
            group[0].slug || ""
          )}
          className="btn btn-sm btn-white btn-outline"
        >
          {texts.common.viewDetails}{" "}
          <MdOutlineKeyboardDoubleArrowRight size={20} />
        </Link>
      </div>
    </div>
  ) : (
    <div className="grid grid-cols-1 gap-y-1">
      {group.map((img, j) => (
        <div
          key={j}
          className="relative group overflow-hidden cursor-pointer rounded-md"
        >
          <div className="md:h-40 sm:h-35 h-30">
            <CardLazyImage src={img.imagePath} alt={img.name} />
          </div>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex flex-col items-center justify-center text-white px-4 text-center">
            <h3 className="text-lg font-semibold mb-1 truncate">{img.name}</h3>
            <Link
              href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                img.categoryName || "",
                img.slug || ""
              )}
              className="btn btn-sm btn-white btn-outline"
            >
              {texts.common.viewDetails}{" "}
              <MdOutlineKeyboardDoubleArrowRight size={20} />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VehicleGalleryCard;
