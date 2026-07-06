import React from "react";

const FixedBackgroundInfoLoader: React.FC = () => {
  return (
    <>
      {[...Array(2)].map((_, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-6 shadow-md border border-white/40"
        >
          <div className="w-2/3 h-5 bg-gray-300 animate-pulse rounded mb-4" />
          <ul className="space-y-3 text-sm">
            {[...Array(5)].map((_, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <div className="w-5 h-5 bg-gray-300 animate-pulse rounded-full" />
                <div className="w-3/4 h-4 bg-gray-300 animate-pulse rounded" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
};

export default FixedBackgroundInfoLoader;
