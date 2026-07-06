import React, { useMemo } from "react";
import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { VehicleCardSkeleton } from "@/components/ui";
import { texts } from "@/shared/ui-texts/texts";
import { useVehicleFilter } from "@/redux/services/used_vehicle";
import UsedVehiclePriceCard from "@/components/ui/cards/UsedVehiclePriceCard";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { FaArrowRight } from "react-icons/fa";
import { VehicleCategoryProps, VehicleItem } from "../type";
import { PiCaretDoubleRightDuotone } from "react-icons/pi";

const VehicleByCategory: React.FC<VehicleCategoryProps> = ({
  categoryName,
  brandname,
  currentVehicleId,
}) => {
  const { usedByPrice, choosePrice } = texts.home.sections.utilities;

  const filter = {
    pageNo: 1,
    pageSize: 10,
    category: categoryName ?? "",
    makerDescription: brandname ?? "",
  };

  const { data, isLoading } = useVehicleFilter(filter);

  const filteredVehicles = useMemo(() => {
    if (!data?.data) return [];
    return data.data.filter(
      (item: VehicleItem) => String(item.id) !== String(currentVehicleId ?? "")
    );
  }, [data, currentVehicleId]);

  if (!isLoading && (!filteredVehicles || filteredVehicles.length === 0)) {
    return null;
  }

  return (
    <SectionWrapper className="bg-white relative">
      <SectionHeading subtitle={choosePrice} title={usedByPrice} align="left" />

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
          {[...Array(4)].map((_, idx) => (
            <VehicleCardSkeleton key={idx} />
          ))}
        </div>
      ) : (
        <CustomSwiper
          data={filteredVehicles}
          renderSlide={(item: VehicleItem) => (
            <UsedVehiclePriceCard
              key={String(item.id ?? Math.random())}
              vehicle={{
                id: String(item.id ?? ""),
                makerModel: item.makerModel ?? "",
                amount: item.amount ?? 0,
                imageUrl: item.imageUrl ?? "/new-car.png",
              }}
            />
          )}
        />
      )}

      <Link
        href={`${APP_ROUTES.USED_VEHICLES}?category=${categoryName}&makerDescription=${brandname}`}
        className="inline-flex items-center font-bold text-sm text-primary hover:tracking-wider transition-all duration-300 "
      >
        View More
        <PiCaretDoubleRightDuotone className="ml-1 mt-0.5" size={17} />{" "}
      </Link>
    </SectionWrapper>
  );
};

export default VehicleByCategory;
