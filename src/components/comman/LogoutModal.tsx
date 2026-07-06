"use client";
import React from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { APP_ROUTES } from "@/shared/constants";
import { useWebModels } from "@/redux/services/new_vehicle";
import CardLazyImage from "./CardLazyImage";
import { formatPrice } from "@/shared/utils/FormatPrice";
import Link from "next/link";
import CustomEmblaSwiper from "./swiper/CustomEmblaSwiper";

type LogoutModalProps = {
  show: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const LogoutModal: React.FC<LogoutModalProps> = ({
  show,
  onConfirm,
  onCancel,
}) => {
  if (!show) return null;

  const { data, isLoading } = useWebModels({
    PageNo: 1,
    PageSize: 10,
    CategoryId: 3,
    IsRecomanded: true,
  });

  const vehicles = data?.data || [];

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white text-black rounded-2xl p-6 w-full max-w-2xl relative">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-3 right-3 text-black text-2xl cursor-pointer"
        >
          <IoClose />
        </button>

        {/* Heading */}
        <h2 className="text-center text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Are you sure you want to logout?
        </h2>

        <p className="text-center mt-1 font-semibold">
          आप ये देखना भूल तो नहीं गए?
        </p>

        {/* Slider */}
        <div className="mt-5">
          {isLoading ? (
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {[...Array(3)].map((_, idx) => (
                <div
                  key={idx}
                  className="min-w-[230px] bg-[#f4f4f4] rounded-xl overflow-hidden p-2 border border-gray-200 shadow animate-pulse"
                >
                  <div className="relative w-full h-32 bg-gray-300 rounded-lg" />
                  <div className="mt-3 h-4 bg-gray-300 rounded w-3/4" />
                  <div className="mt-2 h-3 bg-gray-300 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <CustomEmblaSwiper
              data={vehicles}
              renderSlide={(vehicle, index) => (
                <Link
                  key={index}
                  href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                    vehicle.categoryName,

                    vehicle.slug,
                  )}
                  className="bg-[#f4f4f4] rounded-xl overflow-hidden p-2 border border-gray-200 shadow block group w-[230px]"
                >
                  <div className="relative">
                    <div className="badge badge-ghost badge-xs absolute bottom-1 right-1 z-10">
                      your Dreams Car
                    </div>

                    <CardLazyImage
                      src={vehicle.imagePath || ""}
                      alt={vehicle.name}
                      className="rounded-lg w-full"
                    />
                  </div>

                  <h3
                    className="mt-2 font-semibold text-gray-900 truncate
                    transition-colors duration-300 group-hover:text-primary"
                  >
                    {vehicle.name}
                  </h3>

                  <span className="text-sm text-primary font-extrabold">
                    ₹{formatPrice(vehicle.minPrice || 0)} - ₹
                    {formatPrice(vehicle.maxPrice || 0)}
                  </span>
                </Link>
              )}
            />
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-6 justify-center">
          <button
            onClick={onConfirm}
            className="bg-gradient-to-r from-primary to-secondary text-white font-semibold px-8 py-2 rounded cursor-pointer"
          >
            Logout
          </button>

          <button
            onClick={onCancel}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-8 py-2 rounded cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default LogoutModal;
