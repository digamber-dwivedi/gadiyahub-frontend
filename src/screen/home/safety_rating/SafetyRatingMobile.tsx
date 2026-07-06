"use client"
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";

export default function SafetyRatingMobile({
  initialVehicles = [],
}: {
  initialVehicles?: any[];
}) {
  return (
    <div className="lg:hidden">
      <CustomEmblaSwiper
        data={initialVehicles}
        navigation
        renderSlide={(item: any) => (
          <div className="relative bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-lg overflow-hidden cursor-pointer group">
            <Link
              href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                item.categoryName || "",
                item.slug || "",
              )}`}
            >
              <div className="w-full overflow-hidden rounded-t-xl md:h-70 sm:h-65 h-50">
                <CardLazyImage
                  src={item.imagePath}
                  alt={item.name}
                  responsiveSizes="(max-width: 640px) 200px, (max-width: 1024px) 250px, 350px"
                />
              </div>

              <div className="absolute top-0 left-0 right-0 bg-gradient-to-t from-transparent to-black/80 text-white p-4 z-10">
                <h3 className="text-lg font-semibold">{item.name}</h3>
              </div>
            </Link>
          </div>
        )}
      />
    </div>
  );
}
