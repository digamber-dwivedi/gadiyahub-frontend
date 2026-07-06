"use client";

import { useCreateConnection } from "@/redux/services/chat";
import { APP_ROUTES } from "@/shared/constants";
import showToast from "@/shared/utils/toast";
import { useRouter } from "next/navigation";
import React from "react";
import { FaChevronRight, FaComments } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";
import { useSelector } from "react-redux";

type ContactButtonProps = {
  id: string;
  userId: string;
  image: string;
  title: string;
  rcNumber: string;
  className?: string;
};

const ContactButton: React.FC<ContactButtonProps> = ({
  id,
  userId,
  image,
  title,
  rcNumber,
  className = "",
}) => {
  const router = useRouter();
  const { user: userAuth } = useSelector((state: any) => state.auth);
  const isLoggedIn = !!userAuth?.userId && !!userAuth?.accessToken;

  const [triggerCreateConnection, { isLoading }] = useCreateConnection();

  const handleClick = async () => {
    if (!isLoggedIn) {
      router.push(APP_ROUTES.LOGIN);
      return;
    }

    try {
      const res = await triggerCreateConnection({
        vehicleId: id,
        sellerId: userId,
        vehicleName: title,
        vehiclePicUrl: image,
        rcNumber: rcNumber,
      }).unwrap();

      showToast.success(
        res?.message[0] || "Chat connection created successfully.",
      );

      sessionStorage.setItem(
        "chatData",
        JSON.stringify({
          connectionId: res.data,
          buyerName: title,
          profilePicUrl: image,
        }),
      );

      // ✅ Navigate clean URL
      router.push(APP_ROUTES.CHAT);
    } catch (error: any) {
      const errorMessage =
        error?.data?.messages?.[0] || "Chat connection creation failed";
      showToast.error(errorMessage);
    }
  };

  return (
    <div className={` ${className}`}>
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={`w-full btn btn-primary flex justify-center items-center gap-2 ${
          isLoading ? "opacity-70 cursor-not-allowed" : ""
        }`}
      >
        {isLoading ? (
          <ImSpinner2 className="animate-spin" />
        ) : (
          <>
            <span>Contact Seller</span>
            <FaChevronRight size={14} />
          </>
        )}
      </button>
    </div>
  );
};

export default ContactButton;
