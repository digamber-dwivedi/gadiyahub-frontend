import React from "react";
const CardSkeleton: React.FC = () => {
  return (
    <div
      role="status"
      aria-label="Loading category"
      className="px-2 py-2 rounded-lg inline-flex flex-col justify-between overflow-hidden shadow-lg md:w-[250px] md:h-[180px] w-[200px] flex-shrink-0 bg-white animate-pulse motion-reduce:animate-none md:skew-x-[-10deg]"
    >

      <div className="h-5 bg-gray-300 rounded w-3/4 mb-2" aria-hidden="true" />

      {/* decorative dots */}
      <div className="flex space-x-1 mb-2" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-gray-300" />
        <span className="w-2 h-2 rounded-full bg-gray-300" />
        <span className="w-2 h-2 rounded-full bg-gray-300" />
      </div>

      <div
        className="md:ms-[60px] ms-[10px] h-[125px] w-[180px] bg-gray-300 rounded-lg"
        aria-hidden="true"
      />
    </div>
  );
};

CardSkeleton.displayName = "CardSkeleton";

export default React.memo(CardSkeleton);
