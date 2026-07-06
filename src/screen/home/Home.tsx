import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { createSectionMap } from "@/shared/utils/createSectionMap";

/* Above fold sections */

import Banner from "./banner";
import NewVehicleCategory from "./new_vehicle_category";
import ElectricVehicleSlider from "./ElectricVehicleSlider";
import ExploreFourVehicle from "./ExploreFourVehicle";

/* Static sections */

import SellVehicleSteps from "./sell_vehicle_steps/SellVehicleSection";
import PerfectChoice from "./PerfectChoice";
import SafetyRating from "./safety_rating/SafetyRating";

/* Skeletons */

import SliderSkeleton from "./skeleton/SliderSkeleton";
import GridSkeleton from "./skeleton/GridSkeleton";

/* Dynamic sections */

const VehiclePrices = dynamic(() => import("./VehiclePrices"));
const CVGallerySlider = dynamic(() => import("./cv_gallery/CVGallerySlider"));
const FeaturedVehicle = dynamic(() => import("./FeaturedVehicle"));
const RecommendedVehicles = dynamic(() => import("./RecommendedVehicles"));
const VehicleBrands = dynamic(() => import("./VehicleBrands"));
const VehicleComparison = dynamic(() => import("./VehicleComparison"));
const Tractors = dynamic(() => import("./Tractors"));

type HomeProps = {
  categories?: any;
  staticPageData?: any;
  evVehicles?: any;
  cvVehicles?: any;
  exploreVehicles?: any;
  exploreSubcategories?: any;
  priceVehicles?: any;
  featuredVehicles?: any;
  recommendedVehicles?: any;
  safetyRatingVehicles?: any;
  brandVehicles?: any;
  compareVehicles?: any;
  tractorVehicles?: any;
};

const Home: React.FC<HomeProps> = ({
  categories,
  staticPageData,
  evVehicles,
  exploreVehicles,
  priceVehicles,
  cvVehicles,
  exploreSubcategories,
  featuredVehicles,
  recommendedVehicles,
  safetyRatingVehicles,
  brandVehicles,
  compareVehicles,
  tractorVehicles,
}) => {
  const sectionsMap = createSectionMap(staticPageData?.data?.sections);

  const bannerImages = sectionsMap["Banner Image"] || [];
  const mobileBannerImages = sectionsMap["Mobile Banner"] || [];
  const perfectChoiceImages = sectionsMap["Perfect Choice"] || [];
  const sellVehicleImages = sectionsMap["Sell Vehicle"] || [];
  return (
    <>
      {/* Above fold */}

      <Banner
        desktopImages={bannerImages}
        mobileImages={mobileBannerImages}
        vehicleTypeImages={sectionsMap["Vehicle Type Mobile"] || []}
        categories={categories?.data}
      />

      <NewVehicleCategory categories={categories?.data} />

      <ElectricVehicleSlider data={evVehicles?.data || []} />

      <ExploreFourVehicle
        initialVehicles={exploreVehicles?.data || []}
        initialSubcategories={exploreSubcategories?.data || []}
      />

      {/* Mid fold streaming */}

      <Suspense fallback={<SliderSkeleton />}>
        <VehiclePrices initialVehicles={priceVehicles?.data || []} />
      </Suspense>

      <Suspense fallback={<SliderSkeleton />}>
        <CVGallerySlider initialVehicles={cvVehicles?.data || []} />
      </Suspense>

      <Suspense fallback={<GridSkeleton />}>
        <FeaturedVehicle initialVehicles={featuredVehicles?.data || []} />
      </Suspense>

      {/* Static sections */}

      <SellVehicleSteps images={sellVehicleImages} />

      <PerfectChoice images={perfectChoiceImages} />

      <SafetyRating initialVehicles={safetyRatingVehicles?.data || []} />

      {/* Below fold */}

      <Suspense fallback={<GridSkeleton />}>
        <RecommendedVehicles
          categories={categories?.data}
          tabLoading={false}
          initialVehicles={recommendedVehicles?.data || []}
        />
      </Suspense>

      <Suspense fallback={<GridSkeleton />}>
        <VehicleBrands
          categories={categories?.data}
          initialBrands={brandVehicles?.data || []}
        />
      </Suspense>

      <Suspense fallback={<SliderSkeleton />}>
        <VehicleComparison
          categories={categories?.data}
          tabLoading={false}
          initialComparisons={compareVehicles?.data || []}
        />
      </Suspense>

      <Suspense fallback={<SliderSkeleton />}>
        <Tractors initialTractors={tractorVehicles?.data || []} />
      </Suspense>
    </>
  );
};

export default Home;
