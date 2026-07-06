"use client";
import React, { useEffect, useState } from "react";
import { FaAngleDoubleRight } from "react-icons/fa";
import { VehicleCardProps } from "@/types";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { formatPrice } from "@/shared/utils/FormatPrice";
import {
  useDeleteWishListModel,
  useWishListModel,
} from "@/redux/services/new_vehicle";
import LoginPopup from "@/components/comman/LoginPopup";
import { useSelector } from "react-redux";
import { UserDetailsModal } from "@/components/comman";
import { useUserFormSubmition } from "@/redux/services/content";
import SkeletonLine from "./SkeletonLine";
import Description from "./Description";
import WishlistButton from "./WishlistButton";
import ShareButton from "./ShareButton";
import InfoList from "./InfoList";
import {
  handleWishlistToggle,
  handleShare,
  handleFormSubmit,
  isElectricCategory,
} from "./utils";
import { RiEdit2Fill } from "react-icons/ri";
import AskPriceModal from "@/components/comman/AskPriceModel";

type Props = VehicleCardProps & { isLoading?: boolean };

const ModelDetailsCard: React.FC<Props> = ({ data, isLoading = false }) => {
  const [liked, setLiked] = useState<boolean>(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"askPrice" | "bestOffer" | null>(
    null,
  );

  const { user: userAuth } = useSelector((state: any) => state.auth);
  const isLoggedIn = !!userAuth?.userId && !!userAuth?.accessToken;

  const [addToWishList] = useWishListModel();
  const [removeFromWishList] = useDeleteWishListModel();
  const [submitUserForm] = useUserFormSubmition();

  useEffect(() => {
    setLiked(data?.isWishList || false);
  }, [data]);

  if (!data && !isLoading) return null;

  // Determine modal content based on type
  const modalConfig =
    modalType === "bestOffer"
      ? {
          title: "Continue",
          detailsTitle: "Fill Your Details",
          detailsDescription:
            "Please provide your Information Our team contact you soon. ",
        }
      : {
          title: "Continue",
          detailsTitle: "Fill Your Details",
          detailsDescription:
            "Please provide your details so we can share the vehicle price with you.",
        };

  // URLSearchParams based href generation (no UI change)
  const electricParams = new URLSearchParams({
    category: data?.category || "",
  });

  const newVehicleParams = new URLSearchParams({
    category: data?.category || "",
    subcategory: data?.bodyType || "",
  });

  const changeVehicleHref = isElectricCategory(data?.category)
    ? `${APP_ROUTES.ELECTRIC_VEHICLES_FILTER}?${electricParams.toString()}`
    : `${APP_ROUTES.NEW_VEHICLES_FILTER}?${newVehicleParams.toString()}`;

  return (
    <div className="p-2 sm:p-4 h-fit">
      <LoginPopup
        show={showLoginPopup}
        onClose={() => setShowLoginPopup(false)}
        message={loginMessage}
      />

      {/* Title */}
      <div className="flex justify-between items-start">
        {isLoading ? (
          <SkeletonLine cls="h-5 w-3/4" />
        ) : (
          <h1 className="sm:text-2xl text-lg font-extrabold text-gray-800 truncate max-w-[85%]">
            {data?.name}
          </h1>
        )}
        <div className="flex gap-3 items-center sm:text-lg text-black">
          <WishlistButton
            liked={liked}
            onClick={() =>
              handleWishlistToggle({
                isLoggedIn,
                setLoginMessage,
                setShowLoginPopup,
                liked,
                setLiked,
                addToWishList,
                removeFromWishList,
                slug: data?.slug || "",
              })
            }
          />
          <ShareButton
            onClick={() =>
              handleShare(isLoggedIn, setLoginMessage, setShowLoginPopup)
            }
          />
        </div>
      </div>

      {/* Price */}
      {isLoading ? (
        <SkeletonLine cls="h-5 w-1/3 mt-3" />
      ) : data?.minimumPrice && data?.maximumPrice ? (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>
            <p className="text-primary text-lg sm:text-xl font-extrabold">
              ₹ {formatPrice(data.minimumPrice)} - ₹{" "}
              {formatPrice(data.maximumPrice)}
            </p>
            <div className="flex justify-between text-xs items-center">
              <span>
                Ex-showroom Price in{" "}
                <label
                  onClick={() => {}}
                  className="text-primary text-sm font-bold inline-flex items-center gap-1 cursor-pointer underline"
                >
                  {"New Delhi"} <RiEdit2Fill className="inline" />
                </label>
              </span>
            </div>
          </span>

          <a
            href={`${APP_ROUTES.ON_ROAD_PRICE(
              data?.category || "",
              data?.slug,
            )}`}
            className="text-primary text-sm font-bold underline  sm:mt-0"
          >
            Get On Road Price
          </a>
        </div>
      ) : (
        <AskPriceModal
          vehicleName={data?.name || ""}
          trigger={(openModal) => (
            <button
              type="button"
              onClick={openModal}
              className="btn btn-primary btn-sm mt-3"
            >
              Ask Price
            </button>
          )}
        />
      )}

      <div className="my-4 sm:h-[2px] h-[1px] w-full bg-gradient-to-r from-gray-200 via-primary to-gray-200" />
      {isLoading ? (
        <div className="space-y-3">
          <SkeletonLine cls="h-2 w-20" />
          <SkeletonLine cls="h-2 w-full" />
          <SkeletonLine cls="h-2 w-full" />
          <SkeletonLine cls="h-2 w-full" />
          <SkeletonLine cls="h-2 w-full" />
        </div>
      ) : (
        <Description description={data?.description} />
      )}

      <div className="my-4 sm:h-[2px] h-[1px] w-full bg-gradient-to-r from-gray-200 via-primary to-gray-200" />

      {isLoading ? (
        <div className="space-y-3">
          <SkeletonLine cls="h-4 w-full" />
          <SkeletonLine cls="h-4 w-full" />
          <SkeletonLine cls="h-4 w-full" />
        </div>
      ) : (
        <InfoList data={data} />
      )}

      <div className="mt-2 flex gap-3 justify-center">
        {isLoading ? (
          <>
            <SkeletonLine cls="h-12 w-full rounded-full" />
          </>
        ) : (
          <div className="relative flex sm:flex-row w-full mx-auto mt-4 text-white rounded-full border-[2px] border-primary overflow-hidden ">
            {/* Left Section - Get Best Offer */}
            <button
              onClick={() => {
                setModalType("bestOffer");
                setIsModalOpen(true);
              }}
              className="flex-1 bg-[#FFF] text-[#20569C] flex items-center justify-center gap-2 py-2 font-semibold cursor-pointer max-sm:text-sm"
            >
              Get Best Offer <FaAngleDoubleRight />
            </button>

            {/* Diagonal Divider */}
            <div className="static left-auto w-0 h-full bg-transparent">
              <div className="absolute block top-0 bottom-0 w-4 sm:w-8 bg-[#20569C] transform -skew-x-19 left-1/2 -translate-x-1/2"></div>
            </div>

            {/* Right Section - Change Vehicle */}
            <Link
              className="flex-1 bg-[#20569C] flex items-center justify-center py-2 font-semibold max-sm:text-sm"
              href={changeVehicleHref}
            >
              Change Vehicle
            </Link>
          </div>
        )}
      </div>

      <UserDetailsModal
        title={modalConfig.title}
        detailsTitle={modalConfig.detailsTitle}
        detailsDescription={modalConfig.detailsDescription}
        otpDescription="An OTP has been sent to your registered number."
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setModalType(null);
        }}
        onSubmitOtp={() => {}}
        onSubmitDetails={(values) =>
          handleFormSubmit(values, data, submitUserForm)
        }
      />
    </div>
  );
};

export default ModelDetailsCard;
