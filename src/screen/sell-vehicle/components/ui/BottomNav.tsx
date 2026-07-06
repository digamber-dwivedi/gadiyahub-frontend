"use client";

import { setStep } from "@/redux/slices/sellVehicleSlice";
import React from "react";
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";

interface BottomNavProps {
  onNext?: () => void;
  nextDisabled?: boolean;
  nextLabel?: string; // ✅ dynamic text
  loading?: boolean; // ✅ loading state
}

export default function BottomNav({
  onNext,
  nextDisabled,
  nextLabel = "Next",
  loading = false,
}: BottomNavProps) {
  const { step } = useSelector((state: any) => state.sellVehicle);
  const dispatch = useDispatch();

  const handleBack = () => {
    if (step > 1) dispatch(setStep(step - 1));
  };

  return (
    <div className="w-full border-t-2 border-[#E1E8ED] sm:px-3 px-2 sm:pt-6 pt-4">
      <div className="w-full flex items-center justify-between">
        {/* BACK BUTTON */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 btn btn-primary rounded-lg max-sm:py-1.5"
          disabled={loading} // optional
        >
          <FaArrowAltCircleLeft size={15} />
          Back
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={onNext}
          disabled={nextDisabled || loading}
          className="flex items-center gap-2 btn btn-primary rounded-lg max-sm:py-1.5"
        >
          {loading ? (
            <>
              <span className="loader border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin"></span>
              Loading...
            </>
          ) : (
            <>
              {nextLabel}
              <FaArrowAltCircleRight size={15} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
