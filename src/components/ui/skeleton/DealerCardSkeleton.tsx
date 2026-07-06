const DealerCardSkeleton = () => {
  return (
    <div className="animate-pulse border border-gray-300 bg-white sm:p-4 p-3 rounded-xl shadow-sm space-y-3">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2 mt-4"></div>
      <div className="h-3 bg-gray-300 rounded w-2/3"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2 mt-4"></div>
      <div className="h-3 bg-gray-300 rounded w-2/3"></div>
      <div className="h-3 bg-gray-300 rounded w-full mt-4"></div>
      <div className="h-3 bg-gray-300 rounded w-3/4"></div>
      <div className="flex justify-end mt-3">
        <div className="h-8 w-20 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default DealerCardSkeleton;
