"use client";

import React, { useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import Steps from "./Steps";
import SelectCategory from "./steps/SelectCategory";
import RcInput from "./steps/RcInput";
import VehicleDetails from "./steps/VehicleDetails";
import FillDetails from "./steps/FillDetails";
import Kilometers from "./steps/Kilometers";
import LocationSelect from "./steps/LocationSelect";
import PriceInput from "./steps/PriceInput";
import Description from "./steps/description/Description";
import Success from "./steps/Success";
import MediaUpload from "./steps/mediaUpload";

import {
  resetSellVehicle,
  setFormSubmitSuccess,
  setStep,
} from "@/redux/slices/sellVehicleSlice";
import { vehicleApi } from "@/api-client/used-vehicle";
import { rtkMutation } from "@/shared/utils/requestHandler";
import { mediaUploadHandler } from "@/shared/utils/mediaUploadHandler";
const SellVehicle: React.FC = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useSelector((state: any) => state.auth);
  const userId = user?.userId;
  const { step, rcStatus, rcRaw, formFields } = useSelector(
    (state: any) => state.sellVehicle,
  );

  const [createVehicle] = vehicleApi.create();

  // real files yahan
  const imageFilesRef = useRef<File[]>([]);

  const handleFinalSubmit = async () => {
    if (rcStatus === "success" && !rcRaw) return;

    setLoading(true);

    try {
      let uploadedImages: any[] = [];

      // ============================
      // 1️⃣ Media Upload
      // ============================
      if (imageFilesRef.current.length > 0) {
        const uploadResult = await mediaUploadHandler({
          userId: userId || "visitor",
          intentKey: "USED",
          tempId: "used-vehicle-image",
          files: imageFilesRef.current,
        });

        if (!uploadResult.success || !uploadResult.tempKeys) {
          throw new Error("Image upload failed");
        }

        uploadedImages = uploadResult.tempKeys.map(
          (key: string, index: number) => ({
            mediaKey: key,
            sortOrder: index,
          }),
        );
      }

      // ============================
      // 2️⃣ RC Excluded Keys
      // ============================
      const excludedKeys = [
        "rc_number",
        "vehicle_chasi_number",
        "vehicle_engine_number",
        "fuel_type",
        "color",
        "body_type",
        "maker_model",
        "maker_description",
        "variant",
        "manufacturing_date",
        "registered_at",
        "owner_name",
        "father_name",
        "present_address",
        "permanent_address",
        "mobile_number",
        "owner_number",
      ];

      const finalSurpassRawData =
        rcRaw && rcStatus === "success"
          ? Object.fromEntries(
              Object.entries(rcRaw).filter(
                ([key, value]) =>
                  !excludedKeys.includes(key) &&
                  value !== null &&
                  value !== undefined &&
                  value !== "",
              ),
            )
          : undefined;

      // ============================
      // 3️⃣ RC vs Manual Data
      // ============================
      const rcData =
        rcStatus === "success"
          ? {
              brand: rcRaw.maker_description,
              model: rcRaw.maker_model,
              year: rcRaw.manufacturing_date_formatted.slice(0, 4),
              chassisNumber: rcRaw.vehicle_chasi_number,
              engineNumber: rcRaw.vehicle_engine_number,
              fuelType: rcRaw.fuel_type,
              color: rcRaw.color,
              bodyType: rcRaw.body_type,
              makerModel: rcRaw.maker_model,
              makerDescription: rcRaw.maker_description,
              variant: rcRaw.variant,
              manufacturingDate: rcRaw.manufacturing_date,
              registeredAt: rcRaw.registered_at,
              ownerName: rcRaw.owner_name,
              fatherName: rcRaw.father_name,
              presentAddress: rcRaw.present_address,
              permanentAddress: rcRaw.permanent_address,
              mobileNumber: rcRaw.mobile_number,
              ownerNumber: rcRaw.owner_number,
              surpassRawData: JSON.stringify(finalSurpassRawData),
            }
          : {
              brand: formFields.brand?.name || formFields.brand,
              model: formFields.model?.name || formFields.model,
              year: formFields.year,
              fuelType: formFields.fuel,
              ownerNumber: formFields.owner,
              surpassRawData: JSON.stringify({}),
            };

      // ============================
      // 4️⃣ Final Payload
      // ============================
      const payload = {
        rcNumber: rcRaw?.rc_number,
        homeStateId: formFields.homeStateId || 0,
        districtId: formFields.districtId || 0,
        cityId: formFields.city?.id || 0,
        categoryId: formFields.category?.id || 0,
        description: formFields.description || "",
        currentPrice: formFields.currentPrice || 0,
        kmDriven: formFields.kmDriven || 0,
        latitude: formFields.latitude || 0,
        longitude: formFields.longitude || 0,

        tempId: "used-vehicle-image",
        images: uploadedImages,

        video: formFields.videoKey
          ? { mediaKey: formFields.videoKey }
          : undefined,

        ...rcData,
      };

      // ============================
      // 5️⃣ API Submit
      // ============================
      await rtkMutation({
        mutation: createVehicle,
        arg: { body: payload },
        successMessage: "Vehicle uploaded successfully!",
        errorMessage: "Failed to upload vehicle",
        onSuccess: () => {
          dispatch(setStep(9));
          dispatch(setFormSubmitSuccess());
        },
      });
    } catch (error) {
      console.error("Final submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="sm:p-4 p-2 bg-gradient-to-br from-[#F5F7FA] to-[#C3CFE2] relative pb-10 ">
      <Steps />
      <section className="sm:p-4 p-3 max-sm:px-3 lg:p-[24px_24px_30px_24px] max-w-7xl min-h-[500px] mx-auto bg-gradient-to-br from-[#FAFBFC] to-[#F8F9FF]  shadow-[0px_15px_25px_0px_rgba(0,0,0,0.08)] mt-5  rounded-lg lg:rounded-2xl">
        {step === 1 && <SelectCategory />}
        {step === 2 && <RcInput />}

        {step === 3 && (
          <>
            {rcStatus === "failed" && <FillDetails />}
            {rcStatus === "success" && <VehicleDetails />}
          </>
        )}

        {step === 4 && <Kilometers />}
        {step === 5 && <LocationSelect />}
        {step === 6 && <PriceInput />}
        {step === 7 && <MediaUpload imageFilesRef={imageFilesRef} />}
        {step === 8 && (
          <Description onSubmit={handleFinalSubmit} isLoading={loading} />
        )}
        {step === 9 && <Success />}
      </section>
    </section>
  );
};

export default SellVehicle;
