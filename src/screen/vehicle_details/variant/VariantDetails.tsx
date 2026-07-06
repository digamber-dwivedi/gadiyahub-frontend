"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { skipToken } from "@reduxjs/toolkit/query";

import { SectionWrapper, UserDetailsModal } from "@/components/comman";
import StickySidebar from "../StickySidebar";

import { variantApi, webModelApi } from "@/api-client/new-vehicle";
import { APP_ROUTES } from "@/shared/constants";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";

import { formatPrice } from "@/shared/utils/FormatPrice";

import showToast from "@/shared/utils/toast";

import VehicleImageGallery from "../components/vehicleImageGallery";
import VaraintDetailsCard from "../components/variantDetailsCard";
import FilteredSpecifications from "../components/FilteredSpecifications";
import SpecificationTabs from "../components/specificationTabs";
import VehicleImage from "../components/vehicleImage";
import TopSellingVehicle from "../components/topSellingVehicle";

import { useUserFormSubmition } from "@/redux/services/content";
import { SpecificationItem } from "@/types";
import { slugify } from "@/shared/utils/slugFormat";
import { groupSpecifications } from "@/shared/utils/VehicleDetail";
import { useSelector } from "react-redux";
import SpecialFeatures from "@/screen/model-detailsV2/model-main-page/SpecialFeatures";
import ModelSpecification from "@/screen/model-detailsV2/model-main-page/ModelSpecification";
import VariantsPrice from "./VariantsPrice";
import VariantDetailsCard from "../VariantDetailsCard";
import CompareVarients from "@/screen/model-detailsV2/model-variant-page/CompareVarients";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import ExpertInsights from "@/screen/model-detailsV2/model-expertinsights/ExpertInsights";

const VariantDetails = () => {
  /* -------------------- Hooks (ALWAYS TOP) -------------------- */
  const router = useRouter();
  const params = useParams();
  const state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* -------------------- Params -------------------- */
  const categoryName = Array.isArray(params.category)
    ? params.category.join("/")
    : params.category;
  const modelSlug = Array.isArray(params.model)
    ? params.model.join("/")
    : params.model;

  const variantSlug = Array.isArray(params.variant)
    ? params.variant.join("/")
    : params.variant;

  /* -------------------- API Calls -------------------- */
  const { data, isLoading, error } = variantApi.detailsBySlug(
    modelSlug && variantSlug
      ? { slug: variantSlug, stateId: actualStateId }
      : skipToken,
  );

  const {
    data: modelDetail,
    isLoading: modelIsLoading,
    error: modelError,
  } = webModelApi.detailBySlug(modelSlug ? { slug: modelSlug } : skipToken);

  const { data: similerVehicleData } = webModelApi.similerBySlug(
    modelSlug ? { slug: modelSlug } : skipToken,
  );

  const { data: variantsData, isLoading: isVariantsLoading } =
    variantApi.listWebBySlug(
      modelSlug ? { slug: modelSlug, stateId: actualStateId } : skipToken,
    );

  const [submitUserForm] = useUserFormSubmition();

  /* -------------------- SAFE GUARD (AFTER HOOKS) -------------------- */
  if (!modelSlug || !variantSlug || error || modelError) {
    return (
      <div className="p-6 text-center text-gray-500">
        Invalid vehicle or variant
      </div>
    );
  }

  /* -------------------- Data Prep -------------------- */
  const rawSpecs: SpecificationItem[] = data?.data?.spefications || [];

  const categoryId = data?.data?.categoryId || 0;
  const shouldRenderCategoryBased = categoryId > 0;

  const exteriorImages = modelDetail?.data?.exteriorImages ?? [];
  const interiorImages = modelDetail?.data?.interiorImages ?? [];

  /* -------------------- Handlers -------------------- */
  const handleChangeVariant = (slug: string) => {
    router.replace(
      APP_ROUTES.NEW_VEHICLE_VARIANT_DETAILS(
        slugify(categoryName || ""),
        modelSlug,
        slug,
      ),
    );
  };

  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.VEHICLE_PRICE,
      phoneNumber: values.phone,
      description: "",
      submittedDataJson: JSON.stringify({
        name: values.fullName,
        email: values.email,
        address: values.address,
        vehicleName: data?.data?.variantName,
      }),
    };

    try {
      const response = await submitUserForm(payload).unwrap();
      showToast.success(
        response?.message?.[0] || "Form submitted successfully",
      );
      return true;
    } catch {
      showToast.error("Failed to submit form");
      return false;
    }
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="mb-8">
      {/* Top Section */}
      <SectionWrapper className="md:!py-5 pt-0 mt-0 !px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <VehicleImageGallery
            isLoading={modelIsLoading}
            data={modelDetail?.data}
            slug={modelSlug}
            categoryName={categoryName}
          />
          {/* <VaraintDetailsCard
            slug={variantSlug}
            isLoading={isLoading || isVariantsLoading}
            title={data?.data?.variantName || ""}
            price={data?.data?.price ? formatPrice(data.data.price) : null}
            bodyType={data?.data?.subCategoryName || "N/A"}
            fuelType={data?.data?.fuelType || "N/A"}
            transmission={data?.data?.transmission || "N/A"}
            views={data?.data?.viewCount || 0}
            onChangeVariant={handleChangeVariant}
            onBestOffer={() => setIsModalOpen(true)}
            onGetOnRoadPrice={APP_ROUTES.ON_ROAD_PRICE(
              categoryName || "",
              modelSlug,
            )}
            isInWishList={data?.data?.isInWishList || false}
            variants={variantsData?.data || []}
          /> */}

          <VariantDetailsCard />
        </div>
      </SectionWrapper>

      {/* Middle Section */}
      <div className="grid grid-cols-1 xl:grid-cols-[69%_29%] gap-4 px-1 relative">
        <div>
          <ModelSpecification />
          <VariantsPrice />
          <SpecificationTabs />
          <VehicleImage
            exteriorImages={exteriorImages}
            interiorImages={interiorImages}
            isLoading={isLoading}
            name={data?.data?.variantName || ""}
          />
          <ExpertInsights />
        </div>

        <StickySidebar
          categoryId={categoryId}
          name={data?.data?.variantName || ""}
          hasPrice={!!data?.data?.price}
          variantSlug={variantSlug}
        />
      </div>

      <CompareVarients />
      {/* Category Based */}

      {/* ── Model Compare section ─────────────────────────────────── */}
      {/* {model && <ModelCompareSection data={model} />} */}

      {/* review section  */}
      <UsersReviewSection />

      {/* Modal */}
      <UserDetailsModal
        title="Continue"
        detailsTitle="Fill Your Details"
        detailsDescription="Please provide your information. Our team will contact you soon."
        otpDescription="An OTP has been sent to your registered number."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitOtp={() => {}}
        onSubmitDetails={handleFormSubmit}
      />
    </div>
  );
};

export default VariantDetails;
