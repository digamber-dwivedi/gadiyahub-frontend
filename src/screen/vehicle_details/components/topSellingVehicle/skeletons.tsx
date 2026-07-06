const TopSellingVehicleSkeleton = () => {
  return (
    <div className="min-w-[280px] max-w-[300px] flex-shrink-0 bg-white shadow rounded-2xl overflow-hidden animate-pulse">
      <div className="w-full h-40 bg-gray-200" />
      <div className="px-3 py-2 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="flex justify-between pt-2">
          <div className="h-3 bg-gray-200 rounded w-1/4" />
          <div className="h-3 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
};

export default TopSellingVehicleSkeleton;
