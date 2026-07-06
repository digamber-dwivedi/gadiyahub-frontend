import React from "react";
import { SkeletonVariantCard } from "@/components/ui";
import VariantPriceCard from "./VariantPriceCard";
import { VariantListProps } from "../type";

const VariantList: React.FC<VariantListProps> = ({
  variants,
  hasVariants,
  isVariantListLoading,
  openId,
  toggleCard,
  modelSlug,
  stateId,
  onOpenModal,
  categoryName,
}) => {
  if (isVariantListLoading) {
    return (
      <>
        {Array(5)
          .fill(0)
          .map((_, idx) => (
            <SkeletonVariantCard key={idx} />
          ))}
      </>
    );
  }

  if (!hasVariants) {
    return (
      <div className="text-center text-gray-500 py-10">
        🚫 No Variants Found for this Vehicle.
      </div>
    );
  }

  return (
    <>
      {variants.map((vehicle) => (
        <VariantPriceCard
          key={vehicle.id}
          categoryName={categoryName}
          vehicle={vehicle}
          openId={openId}
          onToggle={toggleCard}
          modelSlug={modelSlug}
          stateId={stateId}
          onOpenModal={onOpenModal}
        />
      ))}
    </>
  );
};

export default VariantList;
