const VehicleCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl">
      <div className="relative bg-white border border-gray-200 rounded-xl   overflow-hidden">
        <div
          className="w-full bg-gray-200 animate-pulse
                        h-[140px] sm:h-[160px] md:h-[190px] lg:h-[210px] xl:h-[240px]"
        />
        <div className="p-3 md:px-4 py-2">
          <div
            className="h-2.5 md:h-4:
           bg-gray-300 rounded w-3/4 mb-2 animate-pulse"
          />
          <div className="h-3.5 md:h-5 bg-gray-300 rounded w-1/2 animate-pulse" />
          <div className="h-8 md:h-10 bg-gray-300 rounded mt-2 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default VehicleCardSkeleton;
