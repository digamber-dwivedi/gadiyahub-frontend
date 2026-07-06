"use client";

import { useState, useEffect } from "react";
import { useUserFormSubmition } from "@/redux/services/content";
import { useParams } from "next/navigation";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { variantApi, webModelApi } from "@/api-client/new-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";
import { useSelector } from "react-redux";

export function useOnRoadPrice() {
  const params = useParams();
  const slug = Array.isArray(params.model)
    ? params.model.join("/")
    : params.model;
  const categoryName = Array.isArray(params.category)
    ? params.category.join("/")
    : params.category;

 const  state = useSelector((state: any) => state.location.state);
    const actualStateId = state.id > 0 ? state.id : 10;

  const [openId, setOpenId] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: variantData, isLoading: isVariantListLoading } =
    variantApi.listWebBySlug(
      slug ? { slug, stateId: actualStateId } : skipToken
    );

  const variants = variantData?.data ?? [];
  const hasVariants = variants.length > 0;

  const { data: modelCardData, isLoading: isModelLoading } =
    webModelApi.modelOverviewBySlug(slug ? { slug } : skipToken);

  const [submitUserForm] = useUserFormSubmition();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (hasVariants) {
      setOpenId(variants[0].id);
    }
  }, [hasVariants, variants]);

  const toggleCard = (id: number) => {
    setOpenId((prev) => (prev === id ? 0 : id));
  };

  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.EMI_CALCULATOR,
      submittedDataJson: JSON.stringify({
        name: values.fullName,
        email: values.email,
        address: values.address,
        vehicleName: modelCardData?.data?.name,
      }),
      phoneNumber: values.phone,
      description: "",
    };
    try {
      const response = await submitUserForm(payload);
      if (response?.data?.succeeded) {
        showToast.success(
          response?.data?.message[0] || "Form submitted successfully"
        );
        return true;
      } else {
        showToast.error("Failed to submit form");
        return false;
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      showToast.error("Something went wrong");
      return false;
    }
  };

  return {
    modelSlug: slug || "",
    categoryName: categoryName || "",
    actualStateId,
    openId,
    isModalOpen,
    setIsModalOpen,
    toggleCard,
    variants,
    hasVariants,
    isVariantListLoading,
    modelCardData,
    isModelLoading,
    handleFormSubmit,
  };
}
