"use client";
import React from "react";
import { RecommendedCardSkeleton } from "@/components/ui";
import NewCard from "@/components/ui/cards/NewCard";

type VehicleGridProps = {
  initialLoading: boolean;
  mergedCars: any[];
  loadingMore: boolean;
  observerRef: React.RefObject<HTMLDivElement | null>;
};

const VehicleGrid: React.FC<VehicleGridProps> = ({
  initialLoading,
  mergedCars,
  loadingMore,
  observerRef,
}) => {
  return (
    <div className="sm:px-4 p-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 gap-2">
        {initialLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <RecommendedCardSkeleton key={i} />
          ))
        ) : mergedCars.length > 0 ? (
          mergedCars.map((car) => <NewCard key={car.id} vehicle={car} />)
        ) : (
          <p className="text-center py-4">No results found</p>
        )}
      </div>

      <div ref={observerRef} className="h-2" />

      {loadingMore && (
        <div className="flex flex-col items-center justify-center py-4">
          <div className="flex items-center space-x-2">
            <div className="w-3.5 h-3.5 bg-primary rounded-full animate-pulse"></div>
            <div className="w-3.5 h-3.5 bg-primary rounded-full animate-pulse [animation-delay:0.2s]"></div>
            <div className="w-3.5 h-3.5 bg-primary rounded-full animate-pulse [animation-delay:0.4s]"></div>
          </div>
          <p className="mt-2 text-gray-600 font-medium">Loading vehicles...</p>
        </div>
      )}
    </div>
  );
};

export default VehicleGrid;
