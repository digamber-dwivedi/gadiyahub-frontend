"use client";
import React from "react";
import {
  FaTimes,
  FaCar,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaIdCard,
  FaShieldAlt,
  FaStore,
  FaTicketAlt,
  FaLink,
  FaPercent,
} from "react-icons/fa";

type PriceData = {
  stateId?: number;
  stateName?: string;
  exShowroomPrice?: number;
  rtoPrice?: number;
  insurancePrice?: number;
  hypothecation?: number;
  tcsPrice?: number;
  fastTag?: number;
  onRoadPrice?: number;
} | null;

type PriceResponse =
  | { succeeded: boolean; data?: PriceData }
  | { error?: any }
  | undefined;

type Vehicle = {
  variantId: number | string;
  modelName?: string;
  name?: string;
} & Record<string, any>;

type Props = {
  open: boolean;
  onClose: () => void;
  loading: boolean;
  prices: Record<number | string, PriceResponse>;
  vehicles: Vehicle[];
};

// Helper functions
const isNumber = (v: unknown): v is number =>
  typeof v === "number" && !isNaN(v);

const fmt = (v?: number | string | null) => {
  if (v == null) return "—";
  if (isNumber(v))
    return `₹${v.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
  return String(v);
};

const Row: React.FC<{
  icon: React.ReactNode;
  label: string;
  value?: number | string | null;
}> = ({ icon, label, value }) => (
  <div className="flex justify-between items-center text-xs sm:text-sm">
    <div className="flex items-center gap-1 sm:gap-2">
      {icon}
      <span className="text-[11px] sm:text-sm text-gray-600">{label}</span>
    </div>
    <span className="font-semibold text-gray-800 text-[12px] sm:text-base">
      {fmt(value)}
    </span>
  </div>
);

const PriceCard: React.FC<{ v: Vehicle; data?: PriceData }> = ({ v, data }) => {
  return (
    <div className="bg-white rounded-md sm:rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-3 sm:p-4">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="p-1.5 sm:p-2 bg-white/10 rounded-md sm:rounded-lg">
            <FaCar className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold sm:font-bold text-white text-sm sm:text-lg truncate">
              {v.modelName ?? v.name}
            </h3>
          </div>
        </div>
      </div>
      <div className="p-2.5 sm:p-3 pb-3 sm:pb-4 space-y-2 sm:space-y-3">
        <Row
          icon={
            <FaMapMarkerAlt className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
          }
          label="Location"
          value={data?.stateName ?? null}
        />
        <Row
          icon={<FaStore className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />}
          label="Ex-Showroom"
          value={data?.exShowroomPrice ?? null}
        />
        <Row
          icon={
            <FaIdCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
          }
          label="RTO"
          value={data?.rtoPrice ?? null}
        />
        <Row
          icon={
            <FaShieldAlt className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
          }
          label="Insurance"
          value={data?.insurancePrice ?? null}
        />
        <Row
          icon={
            <FaTicketAlt className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
          }
          label="Fastag"
          value={data?.fastTag ?? null}
        />
        <Row
          icon={
            <FaPercent className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
          }
          label="TCS"
          value={data?.tcsPrice ?? null}
        />
        <Row
          icon={<FaLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />}
          label="Hypothecation"
          value={data?.hypothecation ?? null}
        />

        <div className="border-t border-gray-200 my-1 sm:my-2" />

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md sm:rounded-lg p-2 sm:p-3 -mx-0.5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1 sm:gap-2">
              <FaRupeeSign className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm font-bold text-gray-700">
                On-Road Price
              </span>
            </div>
            <span className="font-bold text-sm sm:text-lg text-primary">
              {fmt(data?.onRoadPrice ?? null)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function GetOnRoadModal({
  open,
  onClose,
  loading,
  prices,
  vehicles,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <div
        className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-6xl bg-gradient-to-br from-slate-50 to-white rounded-md sm:rounded-lg overflow-hidden max-h-[90vh]">
        {/* Header */}
        <div className="bg-primary p-2 sm:p-3 text-white flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold sm:font-bold tracking-tight">
            On-Road Price Comparison
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <FaTimes className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-2 sm:p-3 overflow-y-auto max-h-[calc(90vh-140px)] sm:max-h-[calc(90vh-180px)]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10 sm:py-16">
              <div className="w-10 h-10 sm:w-16 sm:h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-3 sm:mb-4" />
              <p className="text-gray-600 text-sm sm:text-base font-medium">
                Fetching on-road prices...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
              {vehicles.map((v) => (
                <PriceCard
                  key={v.variantId}
                  v={v}
                  data={(prices[v.variantId] as any)?.data}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
