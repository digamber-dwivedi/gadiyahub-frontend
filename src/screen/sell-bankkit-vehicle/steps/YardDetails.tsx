"use client";
import React, { useState } from "react";

type Props = {
  onNext: () => void;
  onBack: () => void;
  formData: {
    yard?: {
      name: string;
      city: string;
      parkingDate: string;
      parkingAmount: string;
      isRcAvailable: string; // "yes" or "no"
    };
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      yard?: {
        name: string;
        city: string;
        parkingDate: string;
        parkingAmount: string;
        isRcAvailable: string;
      };
    }>
  >;
};

export default function YardDetails({ onNext, onBack, formData, setFormData }: Props) {
  const [name, setName] = useState(formData.yard?.name || "");
  const [city, setCity] = useState(formData.yard?.city || "");
  const [parkingDate, setParkingDate] = useState(formData.yard?.parkingDate || "");
  const [parkingAmount, setParkingAmount] = useState(formData.yard?.parkingAmount || "");
  const [isRcAvailable, setIsRcAvailable] = useState(formData.yard?.isRcAvailable || "");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!name || !city || !parkingDate || !parkingAmount || !isRcAvailable) {
      setError("Please fill all yard details.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      yard: { name, city, parkingDate, parkingAmount, isRcAvailable },
    }));

    setError("");
    onNext();
  };

  return (
    <div className="grid grid-cols-1 min-h-[55vh] md:grid-cols-2 gap-6 sm:p-6 p-3 bg-base-100 rounded shadow">
      {/* Left Info Section */}
      <div className="space-y-4 order-2 md:order-1">
        <h2 className="sm:text-2xl text-lg font-bold text-primary">Why Yard Details Matter?</h2>
        <p className="sm:text-sm text-xs text-gray-600">
          Accurate yard information helps with parking validation and service coordination.
        </p>
        <ul className="list-disc pl-5 sm:text-sm text-xs text-gray-700 space-y-1">
          <li>Enables better scheduling and pickup management.</li>
          <li>Ensures clarity for parking charges.</li>
          <li>Helps verify RC availability and documentation.</li>
        </ul>
      </div>

      {/* Right Form Section */}
      <div className="space-y-4 order-1 md:order-2">
        <h3 className="text-[20px] font-extrabold text-primary relative inline-block">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Enter Yard Details
          </span>
          <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
        </h3>

        <input
          type="text"
          placeholder="Yard Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input text-primary shadow w-full font-semibold focus:outline-0 focus:border-primary"
        />

        <input
          type="text"
          placeholder="Yard City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="input text-primary shadow w-full font-semibold focus:outline-0 focus:border-primary"
        />

        <input
          type="date"
          value={parkingDate}
          onChange={(e) => setParkingDate(e.target.value)}
          className="input text-primary shadow w-full font-semibold focus:outline-0 focus:border-primary"
        />

        <input
          type="number"
          placeholder="Parking Amount (Per Day)"
          value={parkingAmount}
          onChange={(e) => setParkingAmount(e.target.value)}
          className="input text-primary shadow w-full font-semibold focus:outline-0 focus:border-primary"
        />

        <div>
          <label className="block font-semibold text-primary mb-1">Is RC Available?</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-primar">
              <input
                type="radio"
                name="rc"
                value="yes"
                checked={isRcAvailable === "yes"}
                onChange={(e) => setIsRcAvailable(e.target.value)}
                className="radio  radio-primary"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-primar">
              <input
                type="radio"
                name="rc"
                value="no"
                checked={isRcAvailable === "no"}
                onChange={(e) => setIsRcAvailable(e.target.value)}
                className="radio  radio-primary"
              />
              <span>No</span>
            </label>
          </div>
        </div>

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
