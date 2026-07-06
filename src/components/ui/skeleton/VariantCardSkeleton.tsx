export const VariantCardSkeleton = () => (
  <div className="border rounded-xl p-4 shadow-sm animate-pulse bg-white mt-2">
    <div className="h-5 bg-gray-300 rounded w-3/4 mb-3"></div>
    <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
    <div className="flex justify-between mb-3">
      <div className="h-4 w-1/4 bg-gray-300 rounded"></div>
      <div className="h-4 w-1/4 bg-gray-300 rounded"></div>
      <div className="h-4 w-1/4 bg-gray-300 rounded"></div>
    </div>
    <div className="flex gap-2 overflow-x-auto no-scrollbar">
      {[...Array(3)].map((_, index) => (
        <div
          key={index}
          className="min-w-[100px] h-20 bg-gray-200 rounded-md"
        />
      ))}
    </div>
  </div>
);
