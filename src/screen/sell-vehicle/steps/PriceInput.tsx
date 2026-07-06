"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateFormFields, setStep } from "@/redux/slices/sellVehicleSlice";
import { formatIndianNumber } from "../utils/formatIndianNumber";
import FormInput from "../components/form/FormInput";
import PageHeading from "../components/ui/PageHeading";
import AppImage from "@/components/comman/AppImage";
import FormSectionWrapper from "../components/ui/FormSectionWrapper";
import BottomNav from "../components/ui/BottomNav";
import { LiaRupeeSignSolid } from "react-icons/lia";

const contentData = {
  en: {
    heading: "Set a Fair Asking Price",
    paragraph:
      "A reasonable price attracts more buyers and helps you sell faster.",
    bullets: [
      "Consider your vehicle’s model, year, and condition.",
      "Check market prices of similar vehicles.",
      "Be open to slight negotiations.",
    ],
  },
  hi: {
    heading: "उचित बिक्री मूल्य निर्धारित करें",
    paragraph:
      "उचित मूल्य अधिक खरीदारों को आकर्षित करता है और तेजी से बिक्री में मदद करता है।",
    bullets: [
      "अपने वाहन के मॉडल, वर्ष और स्थिति पर विचार करें।",
      "इसी तरह के वाहनों की बाजार कीमतें देखें।",
      "थोड़ी बहुत बातचीत के लिए तैयार रहें।",
    ],
  },
};

export default function PriceInput() {
  const dispatch = useDispatch();

  const amount = useSelector(
    (state: any) => state.sellVehicle.formFields.currentPrice,
  );

  const [price, setPrice] = useState(
    amount ? formatIndianNumber(amount.toString()) : "",
  );
  const [error, setError] = useState("");
  const t = contentData.en;

  const handlePriceChange = (value: string) => {
    if (!value.trim()) {
      setError("Please enter a valid price.");
      setPrice("");
      return;
    }
    setError("");
    let raw = value.replace(/,/g, "");
    if (!/^\d*$/.test(raw)) return;
    setPrice(formatIndianNumber(raw));
  };

  const handleNext = () => {
    const numeric = price.replace(/,/g, "");

    if (!numeric.trim() || isNaN(Number(numeric)) || Number(numeric) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    dispatch(updateFormFields({ currentPrice: Number(numeric) }));
    dispatch(setStep(7));
  };

  return (
    <React.Fragment>
      <div className="grid grid-cols-1 min-h-[45vh] md:grid-cols-2 gap-6 mb-4">
        {/* Left Side Info */}
        <div className="max-w-xl md:order-1 order-2">
          <PageHeading title={t.heading} subtitle={t.paragraph} />

          <ul className="list-disc sm:mt-5 mt-3 sm:pl-5 pl-4  sm:text-[15px] text-sm text-[#6C6354] space-y-1">
            {t.bullets.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
          <div className="h-[250px] w-full flex items-center justify-center mt-5">
            <AppImage
              src="/assets/ic_sell/price_side_image.png" // 👈 apni image path
              alt="km_side_image"
              fill
              className="object-contain h-full"
              wrapperClassName="max-w-md w-full h-full "
              skeletonClassName="rounded-xl"
            />
          </div>
        </div>

        {/* Right input section */}
        <FormSectionWrapper className="md:order-2 order-1">
          <div className="space-y-4 ">
            <h2 className="sm:text-[24px] text-[21px] font-bold">
              Set Your Selling Price
            </h2>
            <FormInput
              value={price}
              label="Selling Price*"
              onChange={handlePriceChange}
              placeholder="Enter price (e.g. 8,50,000)"
              type="tel"
              maxLength={11}
              error={error}
              Icon={LiaRupeeSignSolid}
            />
          </div>
        </FormSectionWrapper>
      </div>
      <BottomNav onNext={handleNext} />
    </React.Fragment>
  );
}
