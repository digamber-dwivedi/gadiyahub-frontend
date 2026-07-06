import React from "react";

interface Props {
  count?: number;
}

const AddressSkeleton: React.FC<Props> = ({ count = 3 }) => {
  return (
    <div className="space-y-4 mt-2 animate-pulse">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-[#FAFAFA] border border-gray-200 shadow p-3 rounded-xl flex items-start gap-3"
        >
          <div className="h-6 w-6 bg-gray-300 rounded-full mt-1"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
            <div className="h-3 bg-gray-200 rounded w-3/4"></div>
          </div>
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="h-5 w-5 bg-gray-300 rounded"></div>
              <div className="h-5 w-5 bg-gray-300 rounded"></div>
            </div>
        </div>
      ))}
    </div>
  );
};

export default AddressSkeleton;
