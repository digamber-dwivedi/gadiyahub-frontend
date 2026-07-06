"use client";

import React from "react";
import Link from "next/link";
import { CardLazyImage } from "@/components/comman";
import { texts } from "@/shared/ui-texts/texts";
import { APP_ROUTES } from "@/shared/constants";
import { VehicleSection } from "@/components/ui/VehicleSection";

export default function CVGallerySlider({
  initialVehicles = [],
}: {
  initialVehicles?: any[];
}) {
  const { title, subtitle } = texts.home.sections.commercialVehicles;

  return (
    <VehicleSection
      bgClassName="bg-primary/10"
      title={title}
      subtitle={subtitle}
      align="center"
      data={initialVehicles}
      isLoading={false}
      emptyText="No gallery images found."
      viewMoreHref={`${APP_ROUTES.NEW_VEHICLES_FILTER}?category=Commercial Vehicle(CV)&type=new`}
      renderCard={(item: any) => (
        <div className="relative bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-lg overflow-hidden cursor-pointer group md:my-3">
          <Link
            href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
              item.categoryName || "",
              item.slug,
            )}`}
          >
            <div className="w-full overflow-hidden rounded-t-xl md:h-70 sm:h-65 h-55">
              <CardLazyImage
                src={item.imagePath}
                alt={item.name}
                className="object-cover"
                responsiveSizes="(max-width: 640px) 200px, (max-width: 1024px) 300px, 320px"
              />
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-4 z-10 transform md:translate-y-full group-hover:translate-y-0 transition duration-300">
              <h3 className="lg:text-lg text-md font-semibold">{item.name}</h3>
            </div>
          </Link>
        </div>
      )}
      navigation
      containerClassName="mt-4"
    />
  );
}
