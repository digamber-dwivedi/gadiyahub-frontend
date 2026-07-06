"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { IoHeartSharp, IoHeartOutline } from "react-icons/io5";
import { RiEdit2Fill } from "react-icons/ri";
import { FaAngleDoubleRight, FaEye, FaShareAlt } from "react-icons/fa";
import LoginPopup from "@/components/comman/LoginPopup";
import showToast from "@/shared/utils/toast";
import {
  useDeleteWishListVariant,
  useWishListVariantMutation,
} from "@/redux/services/new_vehicle";
import { handleShareUtil, handleWishlistToggleUtil } from "./utils";
import { VaraintDetailsCardProps } from "./type";
import AskPriceModal from "@/components/comman/AskPriceModel";
import { buildVariantLabel } from "../emi_calculator/utils";
import Skeleton from "./Skeleton";
import { useSelector } from "react-redux";
const VaraintDetailsCard: React.FC<VaraintDetailsCardProps> = ({
  slug,
  title,
  price,
  views,
  isLoading,
  onChangeVariant,
  onBestOffer,
  onGetOnRoadPrice,
  isInWishList,
  variants = [],
}) => {
  const { user: userAuth } = useSelector((state: any) => state.auth);
  const isLoggedIn = !!userAuth?.userId && !!userAuth?.accessToken;

  const [liked, setLiked] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  const [addToWishList] = useWishListVariantMutation();
  const [removeFromWishList] = useDeleteWishListVariant();

  useEffect(() => {
    setLiked(isInWishList || false);
  }, [isInWishList]);
  if (isLoading) {
    return <Skeleton />;
  }

  const promptLogin = (message: string) => {
    setLoginMessage(message);
    setShowLoginPopup(true);
  };

  const handleWishlistToggle = () =>
    handleWishlistToggleUtil({
      isLoggedIn,
      liked,
      setLiked,
      slug,
      addToWishList,
      removeFromWishList,
      promptLogin,
    });

  const handleShare = () =>
    handleShareUtil({ isLoggedIn, promptLogin, showToast });

  return (
    <>
      <LoginPopup
        show={showLoginPopup}
        onClose={() => setShowLoginPopup(false)}
        message={loginMessage}
      />

      <div className="bg-gradient-to-br from-slate-50 to-gray-100 lg:rounded-xl  overflow-hidden md:mt-0 mt-3">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-[#20569C] to-[#1a3f7a] px-3 py-2 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20"></div>
          <div className="flex justify-between items-start relative z-10">
            <div className="flex-1">
              <h1 className="text-lg md:text-2xl font-bold mb-2 line-clamp-2">
                {title}
              </h1>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-xs text-blue-100 mb-1">
                    Ex Showroom Price{" "}
                  </p>
                  <p className="text-xl md:text-2xl font-bold">
                    ₹{price ? price : "X.Xx.Xxx"}
                  </p>
                </div>
                {price ? (
                  <Link
                    href={onGetOnRoadPrice}
                    className="ml-auto md:ml-6 px-2 py-1 bg-white/20 hover:bg-white/30 rounded-lg font-semibold text-sm transition-all duration-200"
                  >
                    Get On Road Price →
                  </Link>
                ) : (
                  <AskPriceModal
                    vehicleName={title || ""}
                    trigger={(openModal) => (
                      <button
                        type="button"
                        onClick={openModal}
                        className="ml-auto md:ml-6 px-2 py-1 bg-white/20 hover:bg-white/30 rounded-lg font-semibold text-sm transition-all duration-200"
                      >
                        Get On Road Price →
                      </button>
                    )}
                  />
                )}{" "}
              </div>
            </div>

            {/* Wishlist + Share Icons */}
            <div className="flex gap-4 ml-4">
              <button
                onClick={handleWishlistToggle}
                className="w-8 h-8 flex justify-center items-center bg-white/10 hover:bg-red-500/20 rounded-full transition-all duration-200"
              >
                {liked ? (
                  <IoHeartSharp className="text-xl text-red-300" />
                ) : (
                  <IoHeartOutline className="text-xl text-white" />
                )}
              </button>
              <button
                onClick={handleShare}
                className="w-8 h-8 flex justify-center items-center bg-white/10 hover:bg-white/20 rounded-full transition-all duration-200"
              >
                <FaShareAlt className="text-lg text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="px-2 py-2">
          {/* Location & Views Info */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-white rounded-lg p-2 shadow-sm">
              <p className="text-gray-500 text-xs font-semibold mb-1">
                LOCATION
              </p>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-[#20569C]">
                  {"New Delhi"}
                </span>
                <button
                  onClick={() => {}}
                  className="p-1 hover:bg-gray-100 rounded cursor-pointer"
                >
                  <RiEdit2Fill size={14} className="text-[#20569C]" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-2 shadow-sm">
              <p className="text-gray-500 text-xs font-semibold mb-1">VIEWS</p>
              <div className="flex items-center ">
                <FaEye className="text-[#20569C] me-3" />
                <span className="text-base font-bold text-[#20569C]">
                  {views}
                </span>
              </div>
            </div>
          </div>
          {/* Variant Selection */}
          <div className="mb-3">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Select Variant
            </label>
            <select
              onChange={(e) => onChangeVariant(e.target.value)}
              value={slug}
              className="w-full px-2 py-2 bg-white border-2 border-gray-200 rounded-lg text-[#20569C] font-semibold focus:outline-none focus:border-[#1a3f7a] transition-all duration-200"
            >
              <option disabled value="">
                Choose a variant...
              </option>
              {variants.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {buildVariantLabel(v)}
                </option>
              ))}
            </select>
          </div>

          {/* CTA Button */}
          <button
            onClick={onBestOffer}
            className="w-full bg-gradient-to-r from-[#20569C] to-[#1a3f7a] hover:from-[#1a3f7a] hover:to-[#132a57] text-white font-bold py-3 px-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-101"
          >
            <span className="text-lg">Get Best Offer</span>
            <FaAngleDoubleRight className="text-xl" />
          </button>
        </div>
      </div>
    </>
  );
};
export default VaraintDetailsCard;
