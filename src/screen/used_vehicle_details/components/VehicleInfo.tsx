"use client";
import React, { useState } from "react";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { ContactButton } from "@/components/comman";
import { IoHeartOutline, IoHeartSharp } from "react-icons/io5";
import { FaShareAlt, FaAngleDoubleRight } from "react-icons/fa";
import showToast from "@/shared/utils/toast";
import LoginPopup from "@/components/comman/LoginPopup";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { useSelector } from "react-redux";

interface VehicleInfoProps {
  vehicle?: any;
}

export default function VehicleInfo({ vehicle }: VehicleInfoProps) {
  const [liked, setLiked] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const { user: userAuth } = useSelector((state: any) => state.auth);
  const isLoggedIn = !!userAuth?.userId && !!userAuth?.accessToken;

  const handleLoginCheck = (message: string, action: () => void) => {
    if (!isLoggedIn) {
      setLoginMessage(message);
      setShowLoginPopup(true);
    } else {
      action();
    }
  };

  const handleShare = () =>
    handleLoginCheck(
      "You are not logged in. Please log in to share this vehicle.",
      () => {
        const shareUrl = window.location.href;
        if (navigator.share) {
          navigator
            .share({ title: "Check out this vehicle!", url: shareUrl })
            .catch(() => showToast.error("Sharing failed"));
        } else {
          navigator.clipboard.writeText(shareUrl).then(
            () => showToast.success("Link copied to clipboard!"),
            () => showToast.error("Failed to copy link"),
          );
        }
      },
    );

  const handleWishlistToggle = () =>
    handleLoginCheck(
      "You are not logged in. Please log in to add items to your Wishlist.",
      async () => {
        try {
          setLiked(!liked);
        } catch {
          showToast.error("Something went wrong");
        }
      },
    );

  return (
    <div className="flex flex-col justify-between h-full mt-2 md:mt-4 px-2">
      <LoginPopup
        show={showLoginPopup}
        onClose={() => setShowLoginPopup(false)}
        message={loginMessage}
      />

      <div>
        {/* Title and actions */}
        <div className="flex items-center justify-between">
          <h2 className="sm:text-2xl text-lg font-bold truncate capitalize">
            {vehicle?.brand?.toLowerCase()} {vehicle?.model?.toLowerCase()}
          </h2>
          <div className="flex gap-3 items-center sm:text-lg text-black">
            <span className="cursor-pointer" onClick={handleWishlistToggle}>
              {liked ? (
                <IoHeartSharp className="sm:text-2xl text-xl text-red-500" />
              ) : (
                <IoHeartOutline className="sm:text-2xl text-xl" />
              )}
            </span>
            <FaShareAlt
              onClick={handleShare}
              className="cursor-pointer text-xl hover:text-gray-500"
            />
          </div>
        </div>

        {/* Price */}
        <p className="sm:text-xl text-md text-primary sm:mt-3 font-semibold mb-2">
          ₹{formatPrice(vehicle?.currentPrice ?? 0)}
        </p>

        <div className="my-4 sm:h-[2px] h-[1px] w-full bg-gradient-to-r from-gray-200 via-primary to-gray-200" />

        <div className="sm:text-sm sm:my-3 mb-2">
          <p className="text-primary font-bold text-sm pb-2">Descriptions -</p>
          <p className="text-gray-600 text-sm">{vehicle?.description}</p>
        </div>

        <div className="my-4 sm:h-[2px] h-[1px] w-full bg-gradient-to-r from-gray-200 via-primary to-gray-200" />

        {/* Specs */}
        <div className="flex justify-between text-gray-600 font-medium sm:font-bold py-1">
          <p className="text-primary sm:text-sm text-xs">Manufacturing Year</p>
          <p className="sm:text-sm text-xs">
            {vehicle?.manufacturingDate || vehicle?.year || "00"}
          </p>
        </div>
        <div className="flex justify-between mt-3 text-gray-600 font-medium sm:font-bold">
          <p className="text-primary sm:text-sm text-xs">Kilometer driven</p>
          <p className="sm:text-sm text-xs">{vehicle?.kmDriven || "0"}</p>
        </div>
        <div className="flex justify-between mt-3 text-gray-600 font-medium sm:font-bold py-1">
          <p className="text-primary sm:text-sm text-xs">Fuel Type</p>
          <p className="sm:text-sm text-xs">{vehicle?.fuelType}</p>
        </div>
        <div className="flex justify-between mt-3 text-gray-600 font-medium sm:font-bold">
          <p className="text-primary sm:text-sm text-xs">Ownership</p>
          <p className="sm:text-sm text-xs">{vehicle?.ownerNumber || "0"}</p>
        </div>
        <div className="flex justify-between mt-3 text-gray-600 font-medium py-1">
          <p className="sm:text-sm text-xs">
            Location in{" "}
            <span className="text-primary font-medium sm:font-bold inline-flex items-center gap-1">
              {vehicle?.vehicleLocationInfo?.displayAddress}
            </span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 sm:mt-4 mt-2 justify-center items-center">
          <ContactButton
            rcNumber={vehicle?.rcNumber}
            id={vehicle?.id}
            userId={vehicle?.userId || ""}
            image={vehicle?.vehicleImages?.[0] || ""}
            title={vehicle?.brand + " " + vehicle?.model || ""}
            className="overflow-hidden !rounded-full text-nowrap w-[47%] sm:w-[49%]"
          />
          <Link
            href={APP_ROUTES.USED_VEHICLES}
            className="btn btn-primary btn-outline btn-md relative group flex rounded-full text-nowrap w-[47%] sm:w-[49%]"
          >
            Change Vehicle <FaAngleDoubleRight className="ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
