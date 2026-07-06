import Link from "next/link";
import Image from "next/image";
import React from "react";
import { HiArrowSmallUp } from "react-icons/hi2";
import { APP_ROUTES } from "@/shared/constants";
import type {
  ModelDetailUIModel,
  ModelSpecificationItem,
} from "../data/types";

type Car = {
  name: string;
  price: string;
  emi: string;
  img: string;
  transmission: string;
  engine: string;
  fuel: string;
  airbags: string;
  power: string;
  mileage: string;
  clearance: string;
  onRoadLink: string;
  variantLink: string;
  variantNum?: string;
  rating: string;
  reviews: string;
  reviewLink: string;
};

type Props = {
  data?: ModelDetailUIModel | null;
};

const COLUMN_WIDTH = "w-[200px] sm:w-[260px] lg:w-[290px] ";

const findFeatureValue = (
  features: ModelSpecificationItem[],
  labels: string[],
) => {
  const match = features.find((feature) => {
    const label = feature.label.toLowerCase();
    return labels.some((item) => label.includes(item));
  });

  return match?.value || "N/A";
};

const getCurrentFeatures = (data: ModelDetailUIModel): ModelSpecificationItem[] =>
  data.specifications.flatMap((section) => section.items);

const getSimilarFeatures = (
  data: ModelDetailUIModel,
  slug: string,
): ModelSpecificationItem[] => {
  return data.similarModels.find((model) => model.slug === slug)?.keyFeatures || [];
};

const getSimilarModel = (data: ModelDetailUIModel, slug: string) => {
  return data.similarModels.find((model) => model.slug === slug);
};

const mapCompareCars = (data: ModelDetailUIModel): Car[] => {
  if (!data?.similarModels?.length) return [];

  const category = data.basicInfo.categorySlug;

  // ✅ Current Car (same as before)
  const currentFeatures = getCurrentFeatures(data);

  const currentCar: Car = {
    name: data.basicInfo.name,
    price: data.pricing.formattedRange,
    emi: "EMI : N/A",
    img: data.images.primary?.src || "/no-image1.jpg",
    transmission: data.variants.transmissions.join(" / ") || "N/A",
    engine: findFeatureValue(currentFeatures, ["engine capacity"]),
    fuel: data.variants.fuelOptions.join(" / ") || "N/A",
    airbags: findFeatureValue(currentFeatures, ["airbag"]),
    power: findFeatureValue(currentFeatures, ["maximum power"]),
    mileage: findFeatureValue(currentFeatures, ["mileage", "milage"]),
    clearance: findFeatureValue(currentFeatures, ["ground clearance"]),
    onRoadLink: APP_ROUTES.ON_ROAD_PRICE(
      category,
      data.basicInfo.slug
    ),
    variantLink: APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(
      category,
      data.basicInfo.slug
    ),
    variantNum: `${data.variants.total} Variants`,
    rating: "N/A",
    reviews: "0 Reviews",
    reviewLink: `${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
      category,
      data.basicInfo.slug
    )}#reviews`,
  };

  // ✅ Similar Cars (from similarModels)
  const competitorCars: Car[] = data.similarModels.map((model) => {
    const features = model.keyFeatures || [];

    return {
      name: model.name,
      price: model.pricing.formattedRange,
      emi: "EMI : N/A",
      img: model.image?.src || "/no-image1.jpg",
      transmission: model.transmissions.join(" / ") || "N/A",
      engine: findFeatureValue(features, ["engine capacity"]),
      fuel: model.fuelTypes.join(" / ") || "N/A",
      airbags: findFeatureValue(features, ["airbag"]),
      power: findFeatureValue(features, ["maximum power"]),
      mileage: findFeatureValue(features, ["mileage", "milage"]),
      clearance: findFeatureValue(features, ["ground clearance"]),
      onRoadLink: APP_ROUTES.ON_ROAD_PRICE(category, model.slug),
      variantLink: APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(
        category,
        model.slug
      ),
      variantNum: "Variants",
      rating: "N/A",
      reviews: "0 Reviews",
      reviewLink: `${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
        category,
        model.slug
      )}#reviews`,
    };
  });

  return [currentCar, ...competitorCars];
};

// const mapCompareCars = (data: ModelDetailUIModel): Car[] => {
//   const firstPair = data.compareData.items[0];
//   if (!firstPair) return [];

//   const category = data.basicInfo.categorySlug;
//   const currentFeatures = getCurrentFeatures(data);
//   const currentCar: Car = {
//     name: firstPair.current.name,
//     price: firstPair.current.pricing.formattedRange,
//     emi: firstPair.current.formattedEmiStart,
//     img: firstPair.current.image?.src || "/no-image1.jpg",
//     transmission: data.variants.transmissions.join(" / ") || "N/A",
//     engine: findFeatureValue(currentFeatures, ["engine capacity"]),
//     fuel: data.variants.fuelOptions.join(" / ") || "N/A",
//     airbags: findFeatureValue(currentFeatures, ["airbag"]),
//     power: findFeatureValue(currentFeatures, ["maximum power"]),
//     mileage: findFeatureValue(currentFeatures, ["mileage", "milage"]),
//     clearance: findFeatureValue(currentFeatures, ["ground clearance"]),
//     onRoadLink: APP_ROUTES.ON_ROAD_PRICE(category, firstPair.current.slug),
//     variantLink: APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(
//       category,
//       firstPair.current.slug,
//     ),
//     variantNum: `${data.variants.total} Variants`,
//     rating: "N/A",
//     reviews: "0 Reviews",
//     reviewLink: `${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
//       category,
//       firstPair.current.slug,
//     )}#reviews`,
//   };

//   const competitorCars = data.compareData.items.map((pair) => {
//     const features = getSimilarFeatures(data, pair.competitor.slug);
//     const similarModel = getSimilarModel(data, pair.competitor.slug);

//     return {
//       name: pair.competitor.name,
//       price: pair.competitor.pricing.formattedRange,
//       emi: pair.competitor.formattedEmiStart,
//       img: pair.competitor.image?.src || "/no-image1.jpg",
//       transmission: similarModel?.transmissions.join(" / ") || "N/A",
//       engine: findFeatureValue(features, ["engine capacity"]),
//       fuel: similarModel?.fuelTypes.join(" / ") || "N/A",
//       airbags: findFeatureValue(features, ["airbag"]),
//       power: findFeatureValue(features, ["maximum power"]),
//       mileage: findFeatureValue(features, ["mileage", "milage"]),
//       clearance: findFeatureValue(features, ["ground clearance"]),
//       onRoadLink: APP_ROUTES.ON_ROAD_PRICE(category, pair.competitor.slug),
//       variantLink: APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(
//         category,
//         pair.competitor.slug,
//       ),
//       variantNum: "Variants",
//       rating: "N/A",
//       reviews: "0 Reviews",
//       reviewLink: `${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
//         category,
//         pair.competitor.slug,
//       )}#reviews`,
//     };
//   });

//   return [currentCar, ...competitorCars];
// };

export default function CompareSimilarVehicle({ data }: Props) {
  if (!data?.compareData.hasCompareData) return null;
  const cars = mapCompareCars(data);
  const currentVariantSlug = data.compareData.items[0]?.current.variantSlug;
  const compareButtons = [
    { label: "Currently Viewing", link: "#", disabled: true },
    ...data.compareData.items.map((pair) => ({
      label: `${data.basicInfo.name} VS ${pair.competitor.name}`,
      link: APP_ROUTES.COMPARE(data.basicInfo.categorySlug, [
        currentVariantSlug || null,
        pair.competitor.variantSlug,
      ]),
      disabled: false,
    })),
  ];

  if (cars.length === 0) return null;

  return (
    <section
      id="compare"
      className="flex flex-col max-xl:px-4 gap-5 xl:gap-8 py-5 overflow-hidden"
    >
      <h2 className="text-lg md:text-2xl font-semibold">
        <span className="text-primary">Compare {data.basicInfo.name} </span>
        with similar cars
      </h2>

      {/* container */}
      <div className="flex flex-col gap-[22px]">
        <div className="no-scrollbar overflow-x-auto w-full  relative">
          <div className="min-w-max ">
            <div className="absolute top-[8%] sm:top-[10%] left-[55%] sm:left-[20%] 2xl:left-[18%] z-40 bg-white rounded-full w-5 h-5 sm:w-7 sm:h-7 flex justify-center items-center text-[10px] sm:text-sm font-bold drop-shadow-lg ">
              VS
            </div>

            {/* Cards */}
            <div className="flex gap-4">
              {cars.map((car, index) => (
                <div
                  key={car.name + index}
                  className={`${COLUMN_WIDTH} shrink-0 bg-white rounded-xl ${
                    index === 0 ? "sticky left-0 z-30 bg-white" : "relative"
                  }`}
                >
                  <div className="relative">
                    <span className="absolute top-2 left-2 bg-[#E8EEF5] text-xs px-2 py-1 rounded">
                      {car.emi}
                    </span>
                    <Image
                      src={car.img}
                      alt={car.name}
                      width={200}
                      height={150}
                      className="w-full object-contain aspect-3/2"
                    />
                  </div>
                  <div>
                    <h2 className="font-semibold">{car.name}</h2>
                    <p className="text-primary font-bold">{car.price}</p>

                    {car.rating !== "N/A" && (
                      <div className="flex gap-2 mt-1 text-xs">
                        {car.rating}
                        <Link href={car.reviewLink}>
                          <span className="hover:underline">({car.reviews})</span>
                        </Link>
                      </div>
                    )}

                    <div className="flex gap-2 mt-3">
                      <Link href={car.onRoadLink} className="w-full">
                        <span className="bg-primary text-white rounded-full text-xs py-1 flex justify-center">
                          On road price
                        </span>
                      </Link>
                      <Link href={car.variantLink} className="w-full">
                        <span className="bg-primary text-white rounded-full text-xs py-1 flex justify-center">
                          {car.variantNum ?? "Variants"}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* TABLE */}
            <table className="mt-6 border-separate border-spacing-0 min-w-max">
              <tbody>
                {[
                  { label: "Transmission", key: "transmission" },

                  { label: "Engine", key: "engine" },

                  { label: "Fuel Type", key: "fuel" },

                  { label: "Airbags", key: "airbags" },

                  { label: "Power", key: "power" },

                  { label: "Mileage", key: "mileage" },

                  { label: "Ground Clearance", key: "clearance" },
                ].map((row) => (
                  <tr key={row.label}>
                    <td colSpan={cars.length + 1} className="p-0">
                      <div className="bg-[#E8EEF5] text-[#6C6354] px-4 py-2 text-xs sticky left-0 z-30">
                        {row.label}
                      </div>
                      <div className="flex gap-3">
                        {cars.map((car, i) => (
                          <div
                            key={i}
                            className={`${COLUMN_WIDTH} px-4 py-2 text-sm font-medium ${
                              i === 0 ? "sticky left-0 z-30 bg-white" : ""
                            }`}
                          >
                            {car[row.key as keyof Car] as string}
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-6">
              {compareButtons.map((btn, index) => (
                <Link
                  key={btn.label + index}
                  href={btn.link}
                  className={`${COLUMN_WIDTH} shrink-0 ${
                    index === 0 ? "sticky left-0 z-30 bg-white" : ""
                  }`}
                >
                  <span
                    className={`border rounded-lg py-2 flex justify-center text-sm sm:text-base font-medium ${
                      btn.disabled
                        ? "bg-transparent text-[#6C6354]/50 cursor-not-allowed border-[#E1E8ED]"
                        : "hover:bg-[#E1E8ED]/30 border-[#E1E8ED]"
                    }`}
                  >
                    {btn.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Link href={APP_ROUTES.COMPARISON} className="flex justify-end">
          <button className="text-primary text-sm sm:text-base font-medium hover:underline duration-300 inline-flex items-center gap-2 cursor-pointer">
            See All Comparsion{" "}
            <span>
              <HiArrowSmallUp className="text-primary rotate-45 text-2xl" />
            </span>
          </button>
        </Link>
      </div>
    </section>
  );
}
