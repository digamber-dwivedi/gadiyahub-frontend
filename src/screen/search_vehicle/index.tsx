"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { RecommendedCardSkeleton } from "@/components/ui";
import { useVehicleSearch } from "./utils";
import NewCard from "../../components/ui/cards/NewCard";

const SearchVehicle = () => {
  const params = useSearchParams();
  const searchText = params.get("search") ?? "";

  const {
    vehicles,
    isFetching,
    isError,
    isNextLoading,
    hasMore,
    loaderRef,
    pageNo,
  } = useVehicleSearch(searchText);

  const renderCards = () => {
    if (!vehicles || vehicles.length === 0) {
      return (
        <p className="text-center w-full py-10 text-gray-400">
          No vehicles matched your search.
        </p>
      );
    }

    return vehicles.map((vehicle: any) => (
      <NewCard key={vehicle.id} vehicle={vehicle} />
    ));
  };

  return (
    <div className="flex gap-4">
      <div className="w-full px-3 xl:py-6 md:py-4 py-2">
        <div>
          <h1 className="text-lg capitalize inline sm:text-xl lg:text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent leading-tight">
            Search {searchText} Vehicles
          </h1>
          <p className="text-sm text-gray-500 mt-2 max-w-3xl leading-relaxed">
            Explore the best matches based on your search criteria.
          </p>
        </div>

        {isFetching && pageNo === 1 ? (
          <div
            className={
              "p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
            }
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <RecommendedCardSkeleton key={idx} />
            ))}
          </div>
        ) : isError ? (
          <p className="text-center py-10 text-red-500">
            Something went wrong while fetching results.
          </p>
        ) : (
          <>
            <div
              className={
                "p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 "
              }
            >
              {renderCards()}
            </div>

            {(isFetching && pageNo > 1) ||
            (isNextLoading && vehicles.length !== 0) ? (
              <div className="flex flex-col items-center justify-center py-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3.5 h-3.5 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-3.5 h-3.5 bg-primary rounded-full animate-pulse [animation-delay:0.2s]"></div>
                  <div className="w-3.5 h-3.5 bg-primary rounded-full animate-pulse [animation-delay:0.4s]"></div>
                </div>
                <p className="mt-2 text-gray-600 font-medium">
                  Loading vehicles...
                </p>
              </div>
            ) : null}

            {hasMore && <div ref={loaderRef} className="h-1" />}
            {!hasMore && vehicles.length > 0 && (
              <p className="text-center py-6 text-gray-400">
                🎉 You’ve reached the end of results
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};
export default SearchVehicle;
