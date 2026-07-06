"use client";

import React, { useEffect, useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

interface RangeFilterProps {
  label?: string;
  minValue: number;
  maxValue: number;
  value: [number, number];
  onChange: (range: [number, number]) => void;
}

const RangeFilter: React.FC<RangeFilterProps> = ({
  label,
  minValue,
  maxValue,
  value,
  onChange,
}) => {
  const [internalRange, setInternalRange] = useState<[number, number]>(value);

  useEffect(() => {
    setInternalRange(value);
  }, [value]);

  const handleSliderInput = (newRange: [number, number]) => {
    setInternalRange(newRange);
  };

  const handleSliderRelease = () => {
    onChange(internalRange);
  };

  return (
    <div className="mb-4">
      {label && (
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-semibold text-[#0d1f8a]">
            {label}
          </label>
        </div>
      )}
      <div onMouseUp={handleSliderRelease} onTouchEnd={handleSliderRelease}>
        <RangeSlider
          className="custom-slider"
          min={minValue}
          max={maxValue}
          value={internalRange}
          onInput={handleSliderInput}
        />
      </div>
      <div className="flex justify-between text-sm text-gray-700 mt-2 select-none">
        <span>{internalRange[0]}</span>
        <span>{internalRange[1]}</span>
      </div>

      {/* ✅ INLINE STYLE ADDED HERE */}
      <style jsx global>{`
        .custom-slider .range-slider {
          height: 6px;
          background-color: #e5e7eb;
          border-radius: 9999px;
          position: relative;
        }

        .custom-slider .range-slider__range {
          background-color: #20569C;
          border-radius: 9999px;
        }

        .custom-slider .range-slider__thumb {
          background-color: #ffffff;
          border: 2px solid #20569C;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          top: 50%;
          transform: translateY(-50%);
          box-shadow: 0 0 4px rgba(0, 0, 0, 0.15);
          transition: transform 0.2s ease;
        }

        .custom-slider .range-slider__thumb:hover {
          transform: translateY(-50%) scale(1.1);
        }
      `}</style>
    </div>
  );
};

export default RangeFilter;
