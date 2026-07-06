"use client";

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateFormFields } from "@/redux/slices/sellVehicleSlice";

// ✅ utils import
import {
  SuggestionKey,
  getRandomSuggestionLine,
  removeSuggestionLines,
} from "./utils";
import { DescriptionData } from "../../constants/descriptionData";
import PageHeading from "../../components/ui/PageHeading";
import AppImage from "@/components/comman/AppImage";
import FormSectionWrapper from "../../components/ui/FormSectionWrapper";
import AgreementCheckbox from "@/components/comman/AgreementCheckbox";
import BottomNav from "../../components/ui/BottomNav";

export default function Description({
  onSubmit,
  isLoading,
}: {
  onSubmit: () => void;
  isLoading?: boolean;
}) {
  const dispatch = useDispatch();

  const descriptionFromStore = useSelector(
    (state: any) => state.sellVehicle.formFields.description,
  );

  const [description, setDescription] = useState(descriptionFromStore || "");
  const [check, setCheck] = useState(false);
  const [usedSuggestions, setUsedSuggestions] = useState<SuggestionKey[]>([]);

  const current = DescriptionData["en"];

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(updateFormFields({ description: description.trim() }));
    }, 600);

    return () => clearTimeout(timer);
  }, [description, dispatch]);

  // 👉 SAME logic (just utils use kiya)
  const handleAddSuggestion = (suggestion: SuggestionKey) => {
    const isUsed = usedSuggestions.includes(suggestion);

    // ❌ REMOVE
    if (isUsed) {
      setDescription((prev: string) => removeSuggestionLines(prev, suggestion));

      setUsedSuggestions((prev) => prev.filter((item) => item !== suggestion));

      return;
    }

    // ✅ ADD
    const randomLine = getRandomSuggestionLine(suggestion);

    setDescription((prev: string) =>
      prev ? prev + (prev.endsWith(".") ? " " : ". ") + randomLine : randomLine,
    );

    setUsedSuggestions((prev) => [...prev, suggestion]);
  };

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <React.Fragment>
      <div className="grid grid-cols-1 min-h-[45vh] md:grid-cols-2 gap-6 mb-4">
        {/* Left Side Info */}
        <div className="max-w-xl md:order-1 order-2">
          <PageHeading title={current.heading} subtitle={current.paragraph} />
          <ul className="list-disc sm:mt-5 mt-3 sm:pl-5 pl-4  sm:text-[15px] text-sm text-[#6C6354] space-y-1">
            {" "}
            {current.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
          <div className="h-[250px] w-full flex items-center justify-center mt-5">
            <AppImage
              src="/assets/ic_sell/price_side_image.png"
              alt="km_side_image"
              fill
              className="object-contain h-full"
              wrapperClassName="max-w-md w-full h-full "
              skeletonClassName="rounded-xl"
            />
          </div>
        </div>

        <FormSectionWrapper className="md:order-2 order-1">
          <div className="sm:space-y-4 space-y-2 ">
            <h2 className="sm:text-[24px] text-[20px] font-bold">Enter Vehicle Description</h2>
            <textarea
              className="w-full
          rounded-lg
          border-2 border-primary/70
          outline-none
          bg-white
          transition-all duration-200 focus:ring-1 focus:ring-primary focus:border-primary p-3 text-[15px] min-h-[180px]"
              placeholder="Describe your vehicle, any Highlights, Features, Modifications, Condition, etc."
              value={description}
              cols={4}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div>
              <span className="text-gray-900 fs-5 font-medium">
                Select Suggestion:
              </span>
              <div className="flex sm:flex-wrap flex-row max-sm:overflow-x-auto no-scrollbar sm:gap-3 gap-2 mt-2">
                {current.suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    type="button"
                    className="btn btn-primary btn-outline btn-sm rounded-full px-4"
                    onClick={() =>
                      handleAddSuggestion(suggestion as SuggestionKey)
                    }
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
            <AgreementCheckbox
              checked={check}
              onChange={() => {
                setCheck(!check);
              }}
            />
          </div>
        </FormSectionWrapper>
      </div>
      <BottomNav
        onNext={handleSubmit}
        loading={isLoading}
        nextDisabled={!description.trim() || !check}
        nextLabel="Submit"
      />
    </React.Fragment>
  );
}
