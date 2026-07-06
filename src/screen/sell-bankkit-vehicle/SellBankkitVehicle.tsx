"use client";
import { useState } from "react";
import RcInput from "./steps/RcInput";
import VehicleDetailsModal from "./steps/VehicleDetailsModal";
import Kilometers from "./steps/Kilometers";
import YardDetails from "./steps/YardDetails";
import PriceInput from "./steps/PriceInput";
import MediaUpload from "./steps/MediaUpload";
import Description from "./steps/Description";
import Success from "./steps/Success";
import { SectionWrapper } from "@/components/comman";
import Steps from "./Steps";

// ✅ Inline Type Definition
export type VehicleDetails = {
  owner: string;
  registrationNumber: string;
  vehicleName: string;
  fuel: string;
  insurance: string;
  fitness: string;
  rcStatus: string;
  chassis: string;
};
type VehicleFormData = {
  rc?: string;
  vehicleDetails?: VehicleDetails;
  kilometers?: string;
  yard?: {
    name: string;
    city: string;
    parkingDate: string;
    parkingAmount: string;
    isRcAvailable: string;
  };
  price?: string;
  media?: {
    images: File[];
    video: File | null;
  };
  description?: string;
};

const SellBankkitVehicle = () => {
  const [step, setStep] = useState(3);
  const [formData, setFormData] = useState<VehicleFormData>({});

  const next = () => setStep((s) => s + 1);
  const prev = () => setStep((s) => s - 1);

  return (
    <SectionWrapper className="max-w-6xl mx-auto border bg-linear-to-l from-[rgba(0,_0,_128,_0.31)] to-[#D99898] border-gray-300 shadow-sm rounded-xl my-4 sm:my-6">
      <Steps currentStep={step} onStepClick={setStep} formData={formData} />

      {step === 0 && (
        <RcInput onNext={next} formData={formData} setFormData={setFormData} />
      )}
      {step === 1 && formData.vehicleDetails && (
        <VehicleDetailsModal
          data={formData.vehicleDetails}
          onClose={() => setStep(2)}
          onBack={prev}
        />
      )}
      {step === 2 && (
        <Kilometers
          onNext={next}
          onBack={prev}
          formData={formData}
          setFormData={setFormData}
        />
      )}
      {step === 3 && (
        <YardDetails
          onNext={next}
          onBack={prev}
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {step === 4 && (
        <PriceInput
          onNext={next}
          onBack={prev}
          formData={formData}
          setFormData={setFormData}
        />
      )}
      {step === 5 && (
        <MediaUpload
          onNext={next}
          onBack={prev}
          formData={formData}
          setFormData={setFormData}
        />
      )}
      {step === 6 && (
        <Description
          onNext={next}
          onBack={prev}
          formData={formData}
          setFormData={setFormData}
        />
      )}
      {step === 7 && <Success />}
    </SectionWrapper>
  );
};

export default SellBankkitVehicle;
