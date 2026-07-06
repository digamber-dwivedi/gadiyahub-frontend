"use client";
import React, { useState } from "react";
import { MdGTranslate } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { updateFormFields, setStep } from "@/redux/slices/sellVehicleSlice";
import { formatIndianNumber } from "../utils/formatIndianNumber";
import FormInput from "../components/form/FormInput";
import PageHeading from "../components/ui/PageHeading";
import AppImage from "@/components/comman/AppImage";
import { LiaCarSideSolid } from "react-icons/lia";
import FormSectionWrapper from "../components/ui/FormSectionWrapper";
import BottomNav from "../components/ui/BottomNav";

const infoContent = {
  en: {
    heading: "Why Kilometers Matter?",
    paragraph:
      "The number of kilometers your vehicle has traveled helps us understand its usage and estimate its value.",
    bullets: [
      "Lower kilometers can increase resale value.",
      "High mileage may indicate regular long-distance use.",
      "Essential for assessing maintenance needs.",
    ],
  },
  hi: {
    heading: "किलोमीटर क्यों ज़रूरी हैं?",
    paragraph:
      "आपके वाहन द्वारा तय की गई दूरी हमें उसके उपयोग और मूल्य का अनुमान लगाने में मदद करती है।",
    bullets: [
      "कम किलोमीटर फिर से बिक्री मूल्य बढ़ा सकते हैं।",
      "अधिक माइलेज लंबी दूरी के नियमित उपयोग को दर्शा सकता है।",
      "रखरखाव आवश्यकताओं का आकलन करने के लिए आवश्यक।",
    ],
  },
};

export default function Kilometers({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const dispatch = useDispatch();
  const kmDriven = useSelector(
    (state: any) => state.sellVehicle.formFields.kmDriven,
  );

  const [kms, setKms] = useState<string>(
    kmDriven ? formatIndianNumber(String(kmDriven)) : "",
  );
  const [error, setError] = useState("");
  const [lang, setLang] = useState<"en" | "hi">("en");

  const info = infoContent[lang];

  const handleKmsChange = (value: string) => {
    if (!value.trim()) {
      setError("Please enter a valid number of kilometers.");
      setKms("");
      return;
    }
    setError("");
    let raw = value.replace(/,/g, "");
    if (!/^\d*$/.test(raw)) return;
    setKms(formatIndianNumber(raw));
  };

  const handleNext = () => {
    const numericValue = kms.replace(/,/g, "");

    if (!numericValue.trim() || isNaN(Number(numericValue))) {
      setError("Please enter a valid number of kilometers.");
      return;
    }
    setError("");

    dispatch(updateFormFields({ kmDriven: Number(numericValue) }));
    dispatch(setStep(5));
  };

  return (
    <>
      <div className="grid grid-cols-1 min-h-[45vh] md:grid-cols-2 gap-6 mb-4">
        {/* Left Side Info */}
        <div className="max-w-xl md:order-1 order-2">
          <PageHeading title={info.heading} subtitle={info.paragraph} />

          <ul className="list-disc sm:mt-5 mt-3 sm:pl-5 pl-4  sm:text-[15px] text-sm text-[#6C6354] space-y-1">
            {info.bullets.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
          <div className="h-[200px]  w-full flex items-center justify-center mt-5">
            <AppImage
              src="/assets/ic_sell/km_side_image.png" // 👈 apni image path
              alt="km_side_image"
              fill
              className="object-contain h-full"
              wrapperClassName="max-w-md w-full h-full "
              skeletonClassName="rounded-xl"
            />
          </div>
        </div>

        <FormSectionWrapper className="md:order-2 order-1">
          <div className="space-y-4 ">
            <h2 className="sm:text-[24px] text-[21px] font-bold">Kilometers Driven</h2>

            <FormInput
              value={kms}
              label="Kilometer*"
              onChange={handleKmsChange}
              placeholder="Enter kilometers"
              type="tel"
              error={error}
              maxLength={9}
              size={size}
              Icon={LiaCarSideSolid}
            />
          </div>
        </FormSectionWrapper>
      </div>
      <BottomNav onNext={handleNext} />
    </>
  );
}
