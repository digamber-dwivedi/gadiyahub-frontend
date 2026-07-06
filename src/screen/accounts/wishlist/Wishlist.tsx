"use client";

import React, { useState } from "react";
import { FaHeart, FaLongArrowAltRight } from "react-icons/fa";
import {
  useWishList,
  useDeleteWishListModel,
  useDeleteWishListVariant,
} from "@/redux/services/new_vehicle";
import { CardLazyImage } from "@/components/comman";
import { VehicleCardSkeleton } from "@/components/ui";
import showToast from "@/shared/utils/toast";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";

type TabType = "new" | "used";

interface UsedVehicle {
  id: number;
  price: number;
  displayName: string;
  imageUrl: string;
  createdAt: string;
  isVariant: boolean;
}

const Wishlist: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("new");
  const { data, error, isLoading, refetch } = useWishList();

  const [removeModelFromWishList] = useDeleteWishListModel();
  const [removeVariantFromWishList] = useDeleteWishListVariant();

  const handleRemoveFromWishlist = async (id: number, isVariant: boolean) => {
    try {
      if (isVariant) {
        await removeVariantFromWishList({ variantId: id });
      } else {
        await removeModelFromWishList({ modelId: id });
      }
      refetch();
      showToast.success("Removed from Wishlist");
    } catch (error) {
      showToast.error("Failed to remove from wishlist");
      console.error("Failed to remove from wishlist:", error);
    }
  };

  const usedVehicles: UsedVehicle[] = [
    {
      id: 1,
      displayName: "Maruti Swift",
      price: 540000,
      imageUrl: "/used-car.png",
      createdAt: "0001-01-01T00:00:00",
      isVariant: false,
    },
    {
      id: 2,
      displayName: "Honda City",
      price: 625000,
      imageUrl: "/used-car.png",
      createdAt: "0001-01-01T00:00:00",
      isVariant: false,
    },
  ];

  const tabs: { label: string; value: TabType }[] = [
    { label: "New Vehicle", value: "new" },
    { label: "Used Vehicle", value: "used" },
  ];

  const vehiclesToShow = (
    activeTab === "new" ? data?.data : usedVehicles
  )?.filter(
    (vehicle, index, self) =>
      index ===
      self.findIndex(
        (v) => v.id === vehicle.id && v.isVariant === vehicle.isVariant
      )
  );

  return (
    <>
      <h2 className="text-2xl font-semibold text-primary">Wishlist</h2>
      <p className="text-gray-700 text-sm mb-4">
        Review your wishlist anytime.
      </p>

      {/* Tabs */}
      <div className="flex border-b w-fit gap-3 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-2 text-sm font-semibold transition-colors duration-300 border-b-2 ${
              activeTab === tab.value
                ? "border-primary text-primary"
                : "border-transparent text-gray-600 sm:text-sm text-xs hover:text-primary hover:border-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Cards / No Data Message */}
      <div className="grid xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 gap-4">
        {activeTab === "new" && isLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <VehicleCardSkeleton key={index} />
          ))
        ) : vehiclesToShow && vehiclesToShow?.length > 0 ? (
          vehiclesToShow?.map((vehicle) => (
            <div
              key={`${activeTab}-${vehicle.id}-${vehicle.isVariant}`}
              className="border border-gray-200 w-full p-3 rounded-xl shadow-md flex flex-col gap-2 hover:shadow-lg transition-all"
            >
              <CardLazyImage
                src={vehicle.imageUrl}
                alt={vehicle.displayName}
                className="rounded-xl w-full"
              />
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      {vehicle.displayName}
                    </h2>
                    <p className="text-primary font-bold">₹ {vehicle.price}</p>
                  </div>
                  <FaHeart
                    className="text-red-600 text-2xl cursor-pointer"
                    title="Remove from Wishlist"
                    onClick={() =>
                      handleRemoveFromWishlist(vehicle.id, vehicle.isVariant)
                    }
                  />
                </div>
                <Link
                  href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS("", "")}
                  className="btn btn-primary btn-md relative inline-flex group overflow-hidden w-full mt-2"
                >
                  View details <FaLongArrowAltRight />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-8">
            No vehicles found in your wishlist.
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
