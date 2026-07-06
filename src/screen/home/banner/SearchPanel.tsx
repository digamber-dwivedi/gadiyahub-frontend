"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import TabButton from "./TabButton";
import FormFields from "./FormFields";
import { texts } from "@/shared/ui-texts/texts";
import { APP_ROUTES } from "@/shared/constants";
import { Category } from "@/api-client/used-vehicle/lookups/types";

const tabs = ["New Vehicle", "Used Vehicle", "Electric Vehicle"];

const SearchPanel = ({ categories }: { categories?: Category[] }) => {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("New Vehicle");

  const [formValues, setFormValues] = useState({
    category: "",
    brand: "",
    model: "",
  });

  const [selectedNames, setSelectedNames] = useState<{
    categoryName?: string;
    brandName?: string;
  }>({});

  // reset fields on tab change
  useEffect(() => {
    setFormValues({
      category: "",
      brand: "",
      model: "",
    });

    setSelectedNames({});
  }, [activeTab]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { category, brand, model } = formValues;
    const { categoryName, brandName } = selectedNames;

    const baseRoute =
      activeTab === "New Vehicle"
        ? APP_ROUTES.NEW_VEHICLES_FILTER
        : activeTab === "Used Vehicle"
          ? APP_ROUTES.USED_VEHICLES
          : APP_ROUTES.ELECTRIC_VEHICLES_FILTER;

    const queryParams = new URLSearchParams();

    if (categoryName) queryParams.append("category", categoryName);
    if (brandName) queryParams.append("brand", brandName);

    if (category && brand && model) {
      if (activeTab === "Used Vehicle") {
        router.push(`/used-vehicle-detail/${model}`);
      } else {
        router.push(
          APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName || "", model),
        );
      }
      return;
    }

    const qs = queryParams.toString();

    router.push(qs ? `${baseRoute}?${qs}` : baseRoute);
  };

  return (
    <>
      <h2 className="xl:text-[24px] text-[20px] font-extrabold xl:mb-4 mb-3 text-primary">
        {texts.home.findPerfectVehicle}
      </h2>

      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            label={tab}
            isActive={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <FormFields
          activeTab={activeTab}
          values={formValues}
          setValues={setFormValues}
          initialCategory={categories}
          onSelectionChange={setSelectedNames}
        />

        <button type="submit" className="btn btn-primary w-full rounded-full">
          {texts.common.search}
        </button>
      </form>
    </>
  );
};

export default SearchPanel;
