"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStep, updateFormFields } from "@/redux/slices/sellVehicleSlice";
import { lookupsApi } from "@/api-client/used-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";

import CommonSelectModal from "../components/form/CommonSelectModal";
import PageHeading from "../components/ui/PageHeading";
import BottomNav from "../components/ui/BottomNav";

import { LiaCarSideSolid } from "react-icons/lia";
import { HiOutlineCalendarDateRange } from "react-icons/hi2";
import { BsFuelPump } from "react-icons/bs";
import { MdOutlinePerson3 } from "react-icons/md";

// ===================== TYPES =====================
type Step = "brand" | "model" | "year";

// ===================== CONSTANTS =====================
const OWNERSHIPS = [
  { id: "1", name: "1st" },
  { id: "2", name: "2nd" },
  { id: "3", name: "3rd" },
  { id: "4", name: "4th" },
  { id: "5", name: "5th + More" },
];

// ===================== SMALL UI COMPONENTS =====================

const InputField = ({
  label,
  icon: Icon,
  value,
  onClick,
  error,
  placeholder,
}: any) => (
  <div>
    <label className="flex sm:text-[17px] text-[16px] items-center text-[#727272] mb-2">
      <Icon className="me-2 sm:text-2xl text-xl" /> {label}
    </label>

    <input
      readOnly
      value={value}
      onClick={onClick}
      placeholder={placeholder}
      className={`w-full rounded-lg border-2 border-primary/70 bg-white p-3 text-[15px]
        ${error ? "border-red-500" : "focus:ring-1 focus:ring-primary"}`}
    />

    {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
  </div>
);

const ButtonGroup = ({ list, selected, onClick, error }: any) => (
  <div>
    <div className="flex overflow-x-auto no-scrollbar gap-2">
      {list.map((item: any) => (
        <button
          key={item.id}
          onClick={() => onClick(item)}
          className={`!py-2   btn max-sm:btn-sm  rounded-full text-[13px] sm:min-w-26 min-w-22
          ${selected === item.id || selected === item.name ? "" : "btn-outline"} ${error ? "btn-error" : "btn-primary"}`}
        >
          {item.name}
        </button>
      ))}
    </div>
    {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
  </div>
);

// ===================== MAIN COMPONENT =====================

const FillDetails = () => {
  const dispatch = useDispatch();
  const { rcRaw, formFields } = useSelector((s: any) => s.sellVehicle);

  const categoryId = formFields?.category?.id;

  const [step, setStepLocal] = useState<Step>("brand");
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<any>({});

  // ================= API =================

  const { data: brandsRes, isLoading: isBrandLoading } = lookupsApi.brands(
    categoryId ? { categoryId } : skipToken,
  );

  const { data: modelsRes, isLoading: isModelLoading } = lookupsApi.models(
    categoryId && formFields.brand
      ? { categoryId, brandId: formFields.brand.id }
      : skipToken,
  );

  const { data: fuelTypesRes } = lookupsApi.fuelTypes({});

  const brands = brandsRes?.data || [];
  const models = modelsRes?.data || [];

  // ================= DERIVED =================

  const years = useMemo(
    () =>
      Array.from({ length: 21 }, (_, i) => ({
        id: (new Date().getFullYear() - i).toString(),
        name: (new Date().getFullYear() - i).toString(),
      })),
    [],
  );

  const list = useMemo(() => {
    if (step === "brand") return brands;
    if (step === "model") return models;
    if (step === "year") return years;
    return [];
  }, [step, brands, models, years]);

  // ================= EFFECT =================

  useEffect(() => {
    if (!rcRaw) return;

    if (rcRaw.manufacturing_date_formatted && !formFields.year) {
      const y = rcRaw.manufacturing_date_formatted.split("-")[0];
      dispatch(updateFormFields({ year: Number(y) }));
    }
  }, [rcRaw]);

  // ================= HANDLERS =================

  const handleSelect = (item: any) => {
    if (step === "brand") {
      dispatch(updateFormFields({ brand: item, model: undefined }));
      setStepLocal("model");
    } else if (step === "model") {
      dispatch(updateFormFields({ model: item }));
      setOpen(false);
      setStepLocal("brand");
    } else if (step === "year") {
      dispatch(updateFormFields({ year: Number(item.name) }));
      setOpen(false);
    }

    setErrors({ ...errors, brandModel: "", year: "" });
  };

  const handleNext = () => {
    const newErrors: any = {};

    if (!formFields.brand || !formFields.model)
      newErrors.brandModel = "Please select brand & model";

    if (!formFields.year) newErrors.year = "Please select model year";

    if (!formFields.fuel) newErrors.fuel = "Please select fuel type";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    dispatch(setStep(4));
  };

  // ================= UI =================

  return (
    <div className="min-h-[45vh]">
      <PageHeading
        title="Fill Details"
        subtitle="Enter your vehicle information below to proceed."
      />

      <div className="sm:space-y-6 space-y-4 my-6">
        <div className="grid sm:grid-cols-2 sm:gap-6 gap-4">
          {/* BRAND MODEL */}
          <InputField
            label="Brand / Model *"
            icon={LiaCarSideSolid}
            value={[formFields.brand?.name, formFields.model?.name]
              .filter(Boolean)
              .join(" / ")}
            onClick={() => {
              setOpen(true);
              setStepLocal("brand");
            }}
            error={errors.brandModel}
            placeholder="Select Brand / Model"
          />

          {/* YEAR */}
          <InputField
            label="Manufacturing Year (Model Year) *"
            icon={HiOutlineCalendarDateRange}
            value={formFields.year || ""}
            onClick={() => {
              setOpen(true);
              setStepLocal("year");
            }}
            error={errors.year}
            placeholder="Select Year"
          />
        </div>

        {/* FUEL */}
        <div>
          <label className="flex sm:text-[17px] text-[16px] items-center text-[#727272] mb-2">
            <BsFuelPump className="me-2 sm:text-2xl text-xl" /> Select Fuel (
            गाड़ी का फ्यूल ) *
          </label>

          <ButtonGroup
            error={errors.fuel}
            list={fuelTypesRes || []}
            selected={formFields.fuel}
            onClick={(f: any) => {
              dispatch(updateFormFields({ fuel: f.name }));
              setErrors({ ...errors, fuel: "" });
            }}
          />
        </div>

        {/* OWNER */}
        <div>
          <label className="flex sm:text-[17px] text-[16px] items-center text-[#727272] mb-2">
            <MdOutlinePerson3 className="me-2 sm:text-2xl text-xl" /> Select
            OwnerShip (गाड़ी के कितने मालिक रहे हैं?)
          </label>

          <ButtonGroup
            list={OWNERSHIPS}
            selected={formFields.owner}
            onClick={(o: any) => dispatch(updateFormFields({ owner: o.id }))}
          />
        </div>
      </div>

      <BottomNav onNext={handleNext} />

      {/* MODAL */}
      <CommonSelectModal
        open={open}
        onClose={() => setOpen(false)}
        title={`Select ${step}`}
        list={list}
        loading={
          (step === "brand" && isBrandLoading) ||
          (step === "model" && isModelLoading)
        }
        onSelect={handleSelect}
        onBack={step === "model" ? () => setStepLocal("brand") : undefined}
        type={step === "brand" ? "grid" : "list"}
        selected={
          step === "brand"
            ? formFields.brand
            : step === "model"
              ? formFields.model
              : formFields.year
        }
      />
    </div>
  );
};

export default FillDetails;
