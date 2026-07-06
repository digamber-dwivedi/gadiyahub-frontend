"use client";
import React from "react";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { CiCalendar } from "react-icons/ci";
import { IoSpeedometerOutline } from "react-icons/io5";
import { LuFuel } from "react-icons/lu";
import { MdDelete, MdEditSquare } from "react-icons/md";
import { PostedVehicleProps } from "../postedUsedVehicle/type";
import { CardLazyImageUsed } from "@/components/comman";

const PostedVehicleCard: React.FC<PostedVehicleProps> = ({
  vehicle,
  onDelete,
  onToggleSold,
}) => {
  return (
    <div className="border border-gray-200 w-full p-3 rounded-xl shadow-sm flex flex-col gap-2 hover:shadow-lg transition-all">
      <div className="relative rounded-xl w-full h-48 overflow-hidden bg-gray-100">
        <CardLazyImageUsed
          src={vehicle.imagePath}
          alt={vehicle?.makerModel ?? "Vehicle image"}
          sizes="(max-width: 640px) 100vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="flex flex-col gap-2">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="w-[90%]">
            <h2 className="text-lg font-semibold text-gray-700 truncate">
              {vehicle.model || "Unnamed Vehicle"}
            </h2>
            <p className="text-primary text-lg font-bold">
              ₹ {vehicle.currentPrice?.toLocaleString("en-IN") || "N/A"}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href={APP_ROUTES.EDIT_POSTED_VEHICLE(vehicle.id)}
              className="text-gray-700 hover:text-primary text-xs"
            >
              <MdEditSquare className="text-lg" />
            </Link>
            <button
              disabled
              onClick={() => onDelete(vehicle.id)}
              className="text-gray-700 hover:text-red-500 text-xs"
              aria-label="Delete vehicle"
            >
              <MdDelete className="text-xl" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="flex gap-4 justify-between border-b border-gray-300 pb-2">
          <span className="text-gray-600 text-sm inline-flex gap-1 items-center truncate">
            <LuFuel /> {vehicle.fuelType || "N/A"}
          </span>
          <span className="text-gray-600 text-sm inline-flex gap-1 items-center truncate">
            <CiCalendar /> {vehicle.manufacturingDate || "N/A"}
          </span>
          <span className="text-gray-600 text-sm inline-flex gap-1 items-center truncate">
            <IoSpeedometerOutline /> {vehicle.kmDriven || 0} Kms
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-between">
          <label className="label text-primary text-sm font-semibold flex gap-1 items-center">
            <input
              type="checkbox"
              className="checkbox checkbox-primary w-[16px] h-[16px]"
              checked={vehicle.isSold}
              onChange={() => onToggleSold(vehicle.id, vehicle.isSold)}
            />
            Is Sold
          </label>

          <span className="text-gray-700 font-bold text-sm inline-flex gap-1 items-center truncate">
            {vehicle.rcNumber || "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PostedVehicleCard;
