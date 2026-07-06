"use client";
import React from "react";
import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { formatPrice } from "@/shared/utils/FormatPrice";
import { APP_ROUTES } from "@/shared/constants";
import { similerProps } from "@/types";
import { FaAngleDoubleRight, FaTimes } from "react-icons/fa";
import { Dialog } from "@headlessui/react";

const SimilarVehicleModal: React.FC<similerProps> = ({
  isOpen,
  onClose,
  vehicles,
}) => {
  if (!isOpen) return null;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="fixed z-50 inset-0 overflow-y-auto"
    >
      <div className="flex items-center justify-center min-h-screen bg-[#000000a3] relative bg-opacity-70 px-4">
        <div className="bg-white max-w-4xl w-full sm:p-6 p-3 rounded-lg shadow-lg relative z-50  min-h-[50vh]">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-xs btn-circle bg-red-50 absolute right-2 top-2"
          >
            <FaTimes size={13} className=" text-red-600" />
          </button>
          <h2 className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline pb-4 mb-4">
            Similar Vehicles
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto mt-3">
            {vehicles?.slice(0, 6)?.map((v) => (
              <div
                key={v.id}
                className="border border-gray-200 hover:border-primary rounded-lg h-full   shadow-sm  gap-3 hover:shadow-lg "
              >
                <div className="  ">
                  <CardLazyImage
                    src={v.imagePath || ""}
                    alt={v.name}
                    className="object-contain rounded-tl-md max-sm:rounded-bl-md min-sm:rounded-tr-md"
                  />
                </div>
                <div className="p-2">
                  <h3 className="font-bold text-sm  truncate">{v.name}</h3>
                  <p className="text-sm font-bold text-primary">
                    ₹{v.minPrice ? formatPrice(v.minPrice) : "X.xxLac"}
                  </p>
                  <Link
                    href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                      v.categoryName || "",
                      v.slug
                    )}`}
                    className="btn btn-primary sm:w-full btn-outline btn-sm rounded-full  mt-1"
                  >
                    View Details <FaAngleDoubleRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default SimilarVehicleModal;
