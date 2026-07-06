"use client";

import React, { useMemo } from "react";
import { SectionWrapper, UserDetailsModal } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import InfoHeading from "@/components/ui/heading/InfoHeading";
import { useOnRoadPrice } from "./utils";
import VariantList from "./components/VariantList";
import VehicleOverviewCard from "./components/VehicleOverviewCard";

const OnRoadPrice = () => {
  const {
    modelSlug,
    actualStateId,
    openId,
    categoryName,
    isModalOpen,
    setIsModalOpen,
    toggleCard,
    variants = [],
    hasVariants,
    isVariantListLoading,
    modelCardData,
    isModelLoading,
    handleFormSubmit,
  } = useOnRoadPrice();

  const getPrice = (v: any) => {
    const n = Number(v.price);
    return Number.isFinite(n) ? n : 0;
  };

  const sortedVariants = useMemo(() => {
    return [...variants].sort((a, b) => getPrice(a) - getPrice(b));
  }, [variants]);

  return (
    <div className="sm:my-4 my-2 sm:px-3">
      <InfoHeading
        heading="Get On Road Price"
        paragraph="Get the estimated on-road price of your vehicle with our on-road price calculator."
      />

      <div className="grid grid-cols-1 md:grid-cols-[35%_65%] lg:grid-cols-[29%_69%] md:gap-3 gap-2  sm:mb-8 mb-4">
        <VehicleOverviewCard
          modelCardData={modelCardData}
          isModelLoading={isModelLoading}
        />

        <div className="border sm:p-3  p-2 border-gray-200 bg-white rounded-xl shadow-sm">
          <SectionHeading title="Price List" align="left" subtitle="Explore" />

          <VariantList
            variants={sortedVariants}
            modelSlug={modelSlug}
            hasVariants={hasVariants}
            categoryName={categoryName || ""}
            isVariantListLoading={isVariantListLoading}
            openId={openId}
            toggleCard={toggleCard}
            stateId={actualStateId}
            onOpenModal={() => setIsModalOpen(true)}
          />

          <UserDetailsModal
            title="Continue"
            detailsTitle="Get Offer from Dealer"
            detailsDescription="Please fill in your details below. Our team will contact you shortly with the best EMI options available for your selected vehicle."
            otpDescription="An OTP has been sent to your registered number."
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmitOtp={() => {}}
            onSubmitDetails={handleFormSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default OnRoadPrice;
