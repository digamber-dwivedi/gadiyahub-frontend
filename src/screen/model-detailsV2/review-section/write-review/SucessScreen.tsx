"use client";

import React from "react";

interface SuccessScreenProps {
  onReset: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ onReset }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 w-full max-w-md px-8 py-12 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mx-auto mb-6">
          <svg
            className="w-8 h-8 text-green-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Review Submitted!
        </h2>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Thank you for sharing your perspective. Your feedback helps the
          community make better decisions.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-full hover:bg-blue-900 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          Write Another Review
        </button>
      </div>
    </div>
  );
};
