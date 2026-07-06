import { useEffect, useState } from "react";
import { UsedProps } from "../type";
import { DescriptionData } from "../constants/descriptionData";
import AgreementCheckbox from "@/components/comman/AgreementCheckbox";

export default function Description({
  onNext,
  onBack,
  formData,
  setFormData,
  isLoading,
}: UsedProps) {
  const [description, setDescription] = useState(formData.description || "");
  const [language, setLanguage] = useState<"en" | "hi">("en");

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      description: description.trim(),
    }));
  }, [description]);

  const current = DescriptionData[language];

  const handleAddSuggestion = (text: string) => {
    setDescription((prev) =>
      prev
        ? prev.includes(text)
          ? prev
          : prev + (prev.endsWith(".") ? " " : ". ") + text
        : text
    );
  };

  return (
    <div className="bg-base-100 sm:p-6 p-3 rounded shadow min-h-[60vh]">
      <div className="flex justify-end mb-3 gap-2 text-sm">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
          className="border border-gray-300 bg-white rounded px-2 py-1"
        >
          <option value="hi">हिंदी</option>
          <option value="en">English</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Instructional Side */}
        <div className="space-y-4 text-sm md:text-base text-gray-600 order-2 md:order-1">
          <p className="font-semibold text-primary">{current.heading}</p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm md:text-base">
            {current.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Right Textarea Side */}
        <div className="space-y-4 order-1 md:order-2">
          <h3 className="text-[20px] font-extrabold text-primary relative inline-block">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Enter Description
            </span>
            <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
          </h3>

          <label className="text-sm text-primary font-semibold capitalize floating-label w-full">
            <span>Vehicle Description</span>
            <textarea
              className="border border-gray-200 p-4 rounded-xl bg-[#FAFAFA] w-full min-h-[140px] resize-none text-xs sm:text-sm font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
              placeholder="Describe your vehicle, any Highlights, Features, Modifications, Condition, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          <div className="">
            <span className=" text-gray-900 ">Select Suggestion:-</span>
            {/* Suggestions */}
            <div className="flex flex-wrap gap-2 pb-2 mt-2 border-t pt-4 border-red-600">
              {current.suggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  className="px-3 py-1 text-xs sm:text-sm bg-white border border-gray-300 shadow hover:bg-primary hover:text-white rounded-full transition"
                  onClick={() => handleAddSuggestion(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <AgreementCheckbox
            checked={true}
            onChange={(val) => console.log("Agreement checked:", val)}
          />

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-2">
            <button
              className="btn btn-outline btn-primary rounded-full h-fit py-[6px]"
              onClick={onBack}
            >
              Back
            </button>
            <button
              className={`btn relative  !rounded-full !h-fit py-[6px] ${
                isLoading
                  ? "w-27 justify-center bg-[#20569c] text-white"
                  : "btn-primary"
              }`}
              onClick={onNext}
              disabled={!description.trim() || isLoading}
            >
              {isLoading ? (
                <span className="loading loading-spinner mx-auto scale-90"></span>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
