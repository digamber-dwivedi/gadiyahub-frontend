"use client";

import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { useLocation } from "@/components/comman/LocationContext";
import { ExploreFourVehicleCard, VehicleCardSkeleton } from "@/components/ui";
import { SectionHeading } from "@/components/ui/heading";
import {
  useSubcategoryByCategory,
  useWebModelFilter,
} from "@/redux/services/new_vehicle";
import { texts } from "@/shared";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

interface ExploreSubcategoryProps {
  categoryId: number | null;
  categoryName: string;
  subcategoryName: string;
}

const ExploreSubcategory = ({
  categoryId,
  categoryName,
  subcategoryName,
}: ExploreSubcategoryProps) => {
  const { chooseVehicles } = texts.home.sections.exploration;
  const { selectedState } = useLocation();
  const actualStateId = selectedState.id > 0 ? selectedState.id : 10;

  const { data: subcategoryData } = useSubcategoryByCategory({
    id: categoryId ?? 0,
  });

  const subcategories = subcategoryData?.data || [];
  const subcategory = subcategories.find(
    (item) => item.name.trim().toLowerCase() === subcategoryName.toLowerCase()
  );

  const activeSubcategoryId = subcategory?.id;

  const { data, isLoading } = useWebModelFilter({
    PageNo: 1,
    PageSize: 10,
    CategoryId: categoryId ?? undefined,
    SubCategoryId: activeSubcategoryId ?? undefined,
    StateId: actualStateId,
  });

  if (!isLoading && (!data?.data || data.data.length === 0)) {
    return null;
  }

  return (
    <SectionWrapper className="relative">
      <SectionHeading
        subtitle={chooseVehicles}
        title={`Explore ${subcategoryName}`}
        align="left"
      />

      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="min-w-[350px] flex-shrink-0 sm:min-w-0">
              <VehicleCardSkeleton />
            </div>
          ))}
        </div>
      ) : (
        <CustomSwiper
          data={data?.data || []}
          loading={false}
          renderSlide={(item) => {
            const vehicle = {
              slug: item.slug,
              categoryName: item.categoryName,
              name: item.name,
              minPrice: item.minPrice ?? 0,
              maxPrice: item.maxPrice ?? 0,
              imagePath: item.imagePath ?? "/new-car.png",
              emi_StartFrom: item.emi_StartFrom ?? 0,
            };
            return <ExploreFourVehicleCard vehicle={vehicle} />;
          }}
        />
      )}

      <Link
        href={`${APP_ROUTES.NEW_VEHICLES}?category=${encodeURIComponent(
          categoryName
        )}&subcategory=${encodeURIComponent(subcategoryName)}&type=new`}
        className="mt-3 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
      >
        View More
        <FaArrowRight size={14} />
      </Link>
    </SectionWrapper>
  );
};

export default ExploreSubcategory;
