"use client";
import { useEffect, useState } from "react";

type Props = {
  onNext: () => void;
  onBack: () => void;
  formData: {
    description?: string;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      description?: string;
    }>
  >;
};

export default function Description({
  onNext,
  onBack,
  formData,
  setFormData,
}: Props) {
  const [description, setDescription] = useState(formData.description || "");

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      description: description.trim(),
    }));
  }, [description]);

  return (
    <div className="bg-base-100 sm:p-6 p-3 rounded shadow min-h-[60vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Instructional Side */}
        <div className="space-y-4 text-sm md:text-base text-gray-600 order-2 md:order-1">
          <p className="font-semibold text-primary">Why Description Matters?</p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm md:text-base">
            <li>Help buyers understand your vehicle’s condition.</li>
            <li>Mention any modifications, service history, or upgrades.</li>
            <li>Be honest and detailed — it builds trust.</li>
            <li>Use simple language, avoid slang or abbreviations.</li>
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
          <textarea
            className="textarea textarea-bordered w-full min-h-[180px] resize-none text-xs sm:text-sm font-semibold shadow text-primary focus:outline-0 focus:border-primary"
            placeholder="Describe your vehicle, any Highlights, Features, Modifications, Condition, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6">
            <button className="btn btn-outline" onClick={onBack}>
              Back
            </button>
            <button
              className="btn btn-primary"
              onClick={onNext}
              disabled={!description.trim()}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
