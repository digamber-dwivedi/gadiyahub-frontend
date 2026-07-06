"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useGetBuyerConnection } from "@/redux/services/chat";
import { APP_ROUTES } from "@/shared/constants";
import { SectionHeading } from "@/components/ui/heading";
import { IoIosReturnRight } from "react-icons/io";
import { CardLazyImageUsed } from "@/components/comman";

const BuyerChatList = () => {
  const router = useRouter();
  const { data, isLoading, isError } = useGetBuyerConnection();

  const handleChatClick = (chat: any) => {
    sessionStorage.setItem(
      "chatData",
      JSON.stringify({
        connectionId: chat.connectionId,
        buyerName: chat.vehicleName,
        profilePicUrl: chat.vehicleImage,
      })
    );
    router.push(APP_ROUTES.CHAT);
  };

  const renderChats = () => {
    if (isLoading)
      return [1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3 animate-pulse">
          <div className="w-12 h-12 bg-gray-300 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4" />
            <div className="h-3 bg-gray-300 rounded w-1/2" />
          </div>
        </div>
      ));

    if (isError || !data?.data?.length)
      return <div className="text-center text-gray-500">No Chats Available</div>;

    return [...data.data].reverse().map((chat: any) => (
      <li
        key={chat.connectionId}
        onClick={() => handleChatClick(chat)}
        className="flex items-center justify-between border p-3 rounded-2xl bg-[#FAFAFA] shadow cursor-pointer hover:scale-[1.02] hover:shadow-md transition-all"
      >
        <div className="flex items-center gap-3">
          <CardLazyImageUsed
            src={chat.vehicleImage || "/no-image1.jpg"}
            alt={chat.vehicleName}
            className="w-12 h-12 rounded-full object-contain"
          />
          <div>
            <h3 className="font-semibold text-primary truncate">
              {chat.vehicleName || "Unnamed Vehicle"}
            </h3>
            {chat.rcNumber && (
              <p className="font-medium text-primary truncate">{chat.rcNumber}</p>
            )}
          </div>
        </div>
        <IoIosReturnRight className="text-xl text-primary" />
      </li>
    ));
  };

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-4">
      <SectionHeading align="left" title="Buyer Chat Lists" subtitle="Chat List" />
     {renderChats()}
    </div>
  );
};

export default BuyerChatList;
