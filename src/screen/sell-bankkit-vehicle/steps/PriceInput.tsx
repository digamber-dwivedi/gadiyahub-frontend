"use client";
import React, { useState } from "react";

type Props = {
  onNext: () => void;
  onBack: () => void;
  formData: {
    price?: string;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      price?: string;
    }>
  >;
};

export default function PriceInput({ onNext, onBack, formData, setFormData }: Props) {
  const [price, setPrice] = useState(formData.price || "");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!price.trim() || isNaN(Number(price)) || Number(price) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      price,
    }));
    setError("");
    onNext();
  };

  return (
    <div className="grid grid-cols-1 min-h-[55vh] md:grid-cols-2 gap-6 sm:p-6 p-3 bg-base-100 rounded shadow">
      {/* Left Content Section */}
      <div className="space-y-4 order-2 md:order-1">
        <h2 className="sm:text-2xl text-lg font-bold text-primary">Set a Fair Asking Price</h2>
        <p className="sm:text-sm text-xs text-gray-600">
          A reasonable price attracts more buyers and helps you sell faster.
        </p>
        <ul className="list-disc pl-5 sm:text-sm text-xs text-gray-700 space-y-1">
          <li>Consider your vehicle’s model, year, and condition.</li>
          <li>Check market prices of similar vehicles.</li>
          <li>Be open to slight negotiations.</li>
        </ul>
      </div>

      {/* Right Form Section */}
      <div className="space-y-4 order-1 md:order-2">
        <h3 className="text-[20px] font-extrabold text-primary relative inline-block">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Asking Price
          </span>
          <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
        </h3>

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price (e.g. 850000)"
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