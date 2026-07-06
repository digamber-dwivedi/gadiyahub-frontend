import React from "react";
import { FaCalendarAlt, FaCogs, FaGasPump, FaRoad } from "react-icons/fa";
import {
  CardLazyImageUsed,
  CustomSwiper,
  SectionWrapper,
} from "@/components/comman";
import { RippleButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/heading";
import { slider6Breakpoints } from "@/shared/constants";
import { useSimilarVehicle } from "@/redux/services/used_vehicle";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { SimilarVehicleProps } from "./type";

const SimilarVehicle: React.FC<SimilarVehicleProps> = ({
  currentVehicleId,
  categoryId,
  amount,
  fuelType,
}) => {
  const filterParams = {
    currentVehicleId,
    categoryId,
    amount,
    fuelType,
  };

  const { data: similarData } = useSimilarVehicle(filterParams);
  const cars = Array.isArray(similarData) ? similarData : similarData ?? [];
  if (!similarData || similarData?.length === 0) {
    return null;
  }
  return (
    <SectionWrapper>
      <SectionHeading
        title="Similar Vehicles"
        subtitle="Explore our collection of similar vehicles"
      />

      {cars && cars.length > 0 ? (
        <CustomSwiper
          breakpoints={slider6Breakpoints}
          data={cars}
          renderSlide={(car: any) => (
            <div
              key={car?.id ?? Math.random()}
              className="bg-white rounded-2xl mb-3 overflow-hidden shadow-md border border-gray-200 flex flex-col h-full"
            >
              {/* Car Image */}
              <div className="relative w-full h-44 sm:h-48 md:h-52">
                <CardLazyImageUsed
                  src={car?.imageUrl}
                  alt={car?.makerModel ?? "Vehicle image"}
                  className="rounded-t-2xl"
                />
              </div>

              {/* Content */}
              <div className="p-3 flex flex-col justify-between flex-grow">
                <h3 className="font-semibold text-base text-gray-900 line-clamp-1 truncate">
                  {car?.makerModel ?? "Unknown Model"}
                </h3>

                <div className="text-xs text-gray-600 mt-2 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="inline-flex items-center gap-2">
                      <FaCalendarAlt />{" "}
                      <span className="font-medium">
                        {car?.manufacturingDateFormatted ?? "N/A"}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <FaGasPump />{" "}
                      <span className="font-medium">
                        {car?.fuelType ?? "N/A"}
                      </span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-1">
                    <span className="inline-flex items-center gap-2">
                      <FaRoad />{" "}
                      <span className="font-medium">
                        {car?.odometerReading
                          ? car.odometerReading + " Kms"
                          : "N/A"}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <FaCogs />{" "}
                      <span className="font-medium">
                        {car?.bodyType ?? "N/A"}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <RippleButton className="px-3 py-2 text-sm">
                    Contact Seller &gt;&gt;
                  </RippleButton>

                  <div className="text-base font-bold text-right text-gray-800 w-1/2">
                    ₹ {formatPrice(car?.amount)}
                  </div>
                </div>
              </div>
            </div>
          )}
        />
      ) : (
        <div className="text-center text-gray-600 mt-4">
          No similar vehicles found.
        </div>
      )}
    </SectionWrapper>
  );
};

export default SimilarVehicle;
