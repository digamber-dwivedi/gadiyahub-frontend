"use client";

import { useEffect, useState } from "react";

export default function SuccessCard() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  return (
    <div className="sm:p-8 p-0 pb-0  mb-3 sm:max-w-2xl w-full m-auto">
      {/* Animated Circle + Tick */}
      <div className="flex justify-center items-center sm:mb-6 mb-3 text-[14px] ">
        <div className="relative w-20 h-20">
          {/* Circle */}
          <svg className="w-20 h-20 rotate-[-90deg]" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#16a34a"
              strokeWidth="8"
              fill="none"
              strokeDasharray="283"
              strokeDashoffset={animate ? "0" : "283"}
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Check */}
          <svg
            className="w-20 h-20 absolute top-0 left-0"
            viewBox="0 0 100 100"
          >
            <path
              d="M30 52 L45 65 L70 35"
              stroke="#16a34a"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="100"
              strokeDashoffset={animate ? "0" : "100"}
              className="transition-all duration-500 ease-out delay-700"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h1
        className={`text-3xl md:text-4xl font-bold text-green-600 transition-all duration-700 delay-200
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        Congratulations!
      </h1>

      {/* Description */}
      <p
        className={`mt-4 text-gray-600 text-sm md:text-base transition-all duration-700 delay-300
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        Your vehicle listing has been submitted successfully. Our team is
        reviewing your submission and it will be approved within 1 hour.
      </p>
    </div>
  );
}
