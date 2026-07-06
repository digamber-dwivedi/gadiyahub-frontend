"use client";
import React, { useState } from "react";

type Props = {
  onNext: () => void;
  onBack: () => void;
  formData: {
    kilometers?: string;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      kilometers?: string;
    }>
  >;
};

export default function Kilometers({
  onNext,
  onBack,
  formData,
  setFormData,
}: Props) {
  const [kms, setKms] = useState<string>(formData.kilometers || "");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!kms.trim() || isNaN(parseInt(kms)) || parseInt(kms) < 0) {
      setError("Please enter a valid number of kilometers.");
      return;
    }

    setError("");
    setFormData((prev) => ({
      ...prev,
      kilometers: kms,
    }));
    onNext();
  };

  return (
    <div className="grid grid-cols-1 min-h-[55vh] md:grid-cols-2 gap-6 p-6 bg-base-100 rounded shadow">
      {/* Left Content */}
      <div className="space-y-4 order-2 md:order-1">
        <h2 className="sm:text-2xl text-lg font-bold text-primary">
          Why Kilometers Matter?
        </h2>
        <p className="sm:text-sm text-xs text-gray-600">
          The number of kilometers your vehicle has traveled helps us understand
          its usage and estimate its value.
        </p>
        <ul className="list-disc pl-5 sm:text-sm text-xs text-gray-700 space-y-1">
          <li>Lower kilometers can increase resale value.</li>
          <li>High mileage may indicate regular long-distance use.</li>
          <li>Essential for assessing maintenance needs.</li>
        </ul>
      </div>

      {/* Right Form */}
      <div className="space-y-4 order-1 md:order-2">
        <h3 className="text-[20px] font-extrabold text-primary relative inline-block">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Kilometers Driven
          </span>
          <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
        </h3>
        <input
          type="number"
          value={kms}
          onChange={(e) => setKms(e.target.value)}
          placeholder="Enter kilometers driven"
          className="input input-md w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
        />

        {error && <p className="text-error text-sm">{error}</p>}

        <div className="flex justify-between mt-4">
          <button onClick={onBack} className="btn btn-outline">
            Back
          </button>
          <button onClick={handleNext} className="btn btn-primary">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
