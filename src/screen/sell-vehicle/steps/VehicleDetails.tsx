"use client";

import { useSelector, useDispatch } from "react-redux";
import { setStep } from "@/redux/slices/sellVehicleSlice";
import { VEHICLE_FIELDS } from "../constants/vehicleFields";
import { formatDateVehicle } from "../utils/formatVehicleDate";
import PageHeading from "../components/ui/PageHeading";
import BottomNav from "../components/ui/BottomNav";

export default function VehicleDetails() {
  const dispatch = useDispatch();
  const { rcRaw } = useSelector((state: any) => state.sellVehicle);

  return (
    <>
      <PageHeading
        title={"Vehicle Details"}
        subtitle="Here is the complete information for your vehicle."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4  mt-4 mb-8">
        {VEHICLE_FIELDS.map((item) => (
          <DetailItem
            key={item.key}
            label={item.label}
            icon={item.icon}
            value={rcRaw?.[item.key] ?? null}
          />
        ))}
      </div>
      <BottomNav onNext={() => dispatch(setStep(4))} />
    </>
  );
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string | null;
}) {
  const formattedValue = value ? formatDateVehicle(value) : null;

  return (
    <div className="flex items-start gap-4 bg-[#F9FAFB] border border-[#E1E8ED] shadow-[0.5px_2px_2px_0px_rgba(0,0,0,0.2)] p-4 max-sm:py-3 sm:rounded-lg rounded-md">
      <div className="text-primary text-xl">{icon}</div>
      <div>
        <p className="text-sm text-[#6C6354] mb-1">{label}</p>
        <p className="font-semibold text-primary   text-[16px]">
          {formattedValue || "formattedValue"}
        </p>
      </div>
    </div>
  );
}
