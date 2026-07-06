import React from "react";
import VehicleOverview from "@/components/ui/cards/VehicleOverview";
import { RecommendedCardSkeleton } from "@/components/ui";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { APP_ROUTES } from "@/shared/constants";
import { VehicleOverviewCardProps } from "../type";

const VehicleOverviewCard: React.FC<VehicleOverviewCardProps> = ({
  modelCardData,
  isModelLoading,
}) => {
  return (
    <div className="h-fit md:sticky top-10 md:mt-4">
      {isModelLoading ? (
        <RecommendedCardSkeleton />
      ) : (
        <VehicleOverview
          imageUrl={modelCardData?.data?.imagePath || ""}
          name={modelCardData?.data?.name || ""}
          price={
            modelCardData?.data?.minPrice && modelCardData?.data?.maxPrice
              ? `${formatPrice(modelCardData.data.minPrice)} - ${formatPrice(
                  modelCardData.data.maxPrice
                )}`
              : "X.xxLac"
          }
          CC={modelCardData?.data?.cc ?? ""}
          Milage={modelCardData?.data?.milage ?? ""}
          linkToDetails={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
            modelCardData?.data?.categoryName || "",
            modelCardData?.data?.slug
          )}`}
        />
      )}
    </div>
  );
};

export default VehicleOverviewCard;
