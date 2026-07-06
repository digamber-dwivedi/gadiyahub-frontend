"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaChevronRight } from "react-icons/fa6";

import TabsHeader from "@/components/ui/tabs/TabHeader";
import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { texts } from "@/shared/ui-texts/texts";
import { CategoryCompProps } from "@/types";
import { useBrandOrder } from "@/redux/services/new_vehicle";
import { BrandCard } from "@/components/ui";
import { APP_ROUTES } from "@/shared/constants";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

interface VehicleBrandsProps extends CategoryCompProps {
  initialBrands?: any[];
}

export default function VehicleBrands({
  categories,
  initialBrands = [],
}: VehicleBrandsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();

  const { selectBrand, topBrands } = texts.home.sections.usedVehicles;

  const categoryLabels = categories?.map((cat) => cat.name) || [];
  const categoryIds = categories?.map((cat) => cat.id) || [];

  const selectedCategoryName = categoryLabels[activeTab] || categoryLabels[0];
  const selectedCategoryId = categoryIds[activeTab] || categoryIds[0];

  const { data } = useBrandOrder(
    {
      Pageno: 1,
      Pagesize: 10,
      CategoryId: selectedCategoryId,
    },
    {
      skip: activeTab === 0,
    },
  );

  const brands = activeTab === 0 ? initialBrands : data?.data || [];

  const visibleBrands = brands.slice(0, 10);
  const hasMore = brands.length > 4;

  const handleViewMore = () => {
    router.push(`${APP_ROUTES.BRAND(selectedCategoryName)}`);
  };

  const sliderData = hasMore
    ? [...visibleBrands, { type: "viewMore" }]
    : visibleBrands;

  return (
    <SectionWrapper>
      <SectionHeading
        subtitle={selectBrand}
        title={topBrands}
        align="center"
        showUnderline
      />

      <TabsHeader
        labels={categoryLabels}
        activeIndex={activeTab}
        onTabClick={setActiveTab}
      />

      <div className="relative py-4">
        <CustomEmblaSwiper
          key={activeTab}
          data={sliderData}
          navigation
          renderSlide={(brand: any) => {
            if (brand.type === "viewMore") {
              return (
                <div
                  onClick={handleViewMore}
                  className="h-full bg-primary/10 border-primary border-2 border-dashed p-2 rounded-sm flex flex-col items-center justify-center text-primary cursor-pointer hover:bg-primary/20 w-48 max-lg:w-42 max-sm:w-34"
                >
                  <FaChevronRight className="text-3xl mb-2" />
                  <p className="text-sm font-semibold">
                    {texts.common.viewMore}
                  </p>
                </div>
              );
            }

            return (
              <BrandCard
                name={brand.name}
                logoPath={brand.logoPath || ""}
                categoryName={selectedCategoryName}
              />
            );
          }}
        />
      </div>
    </SectionWrapper>
  );
}
