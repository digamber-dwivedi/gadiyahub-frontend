"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useGetSellerConnection } from "@/redux/services/chat";
import { APP_ROUTES } from "@/shared/constants";
import { CardLazyImageUsed } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";

const SellerChatList = () => {
  const { data, isLoading, isError } = useGetSellerConnection();
  const router = useRouter();
  const [openVehicleId, setOpenVehicleId] = useState<string | null>(null);

  const handleChatClick = (connection: any) => {
    sessionStorage.setItem("chatData", JSON.stringify(connection));
    router.push(APP_ROUTES.CHAT);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="p-3 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-20 bg-gray-200 rounded-lg animate-pulse"
            />
          ))}
        </div>
      );
    }

    if (isError || !data?.data?.length) {
      return (
        <div className="text-center text-gray-500 mt-10">
          No Chats Available
        </div>
      );
    }

    return [...data.data].reverse().map((vehicle: any) => (
      <div
        key={vehicle.vehicleId}
        className="bg-white shadow rounded-xl p-1 mb-2"
      >
        {/* Vehicle Header */}
        <div
          onClick={() =>
            setOpenVehicleId(
              openVehicleId === vehicle.vehicleId ? null : vehicle.vehicleId
            )
          }
          className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded-md"
        >
          <div className="w-16 h-16 rounded-lg overflow-hidden">
            <CardLazyImageUsed
              src={vehicle.vehicleImage || "/no-image1.jpg"}
              alt="Vehicle"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold truncate">
              {vehicle.vehicleName || "Unnamed Vehicle"}{" "}
              {vehicle.rcNumber && (
                <span className="text-sm text-gray-500">
                  ({vehicle.rcNumber})
                </span>
              )}
            </h3>
            <p className="text-sm text-gray-500">
              {vehicle.connections?.length || 0} Buyers
            </p>
          </div>
        </div>

        {/* Buyers List */}
        {openVehicleId === vehicle.vehicleId && (
          <ul className="mt-3 space-y-2">
            {vehicle.connections?.map((conn: any) => (
              <li
                key={conn.connectionId}
                onClick={() => handleChatClick(conn)}
                className="flex items-center gap-3 p-2 bg-gray-50 hover:bg-blue-100 rounded-xl cursor-pointer transition"
              >
                <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm font-semibold">
                  {conn.buyerName?.[0]?.toUpperCase()}
                </div>
                <span className="text-gray-800 font-medium">
                  {conn.buyerName}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    ));
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <SectionHeading
        align="left"
        title="Seller Vehicle Chats"
        subtitle="Chat List"
      />
      {renderContent()}
    </div>
  );
};

export default SellerChatList;
