"use client";

/**
 * VariantPricesSection — Blue Accent with Underline Tabs
 *
 * Premium redesign: strong blue price highlights, underline fuel tabs,
 * pill transmission tabs, left-accent border on expanded card,
 * smooth accordion with staggered content reveal.
 *
 * All data fetching happens server-side; this file owns only
 * ephemeral UI state (active tabs, open accordion row).
 */

import React, { useMemo, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { PiCalculatorLight } from "react-icons/pi";
import { MdLocalGasStation } from "react-icons/md";
import { TbManualGearboxFilled } from "react-icons/tb";

import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import CommonTabs from "@/components/ui/tabs/CommonTabs";
import type { PriceVariantBreakdown } from "@/v2/domains/newVehicle/types/price.types";

/* ─── constants ────────────────────────────────────────────────────────── */

const ALL = "all" as const;
type TabValue = string;

interface Props {
  modelName: string;
  cityName: string;
  fuelTypes: string[];
  transmissions: string[];
  variants: PriceVariantBreakdown[];
  aside?: React.ReactNode;
}

/* ─── helpers ──────────────────────────────────────────────────────────── */

const formatINR = (num: number) => `₹${num.toLocaleString("en-IN")}`;

const buildTabs = (values: string[]) => [
  { label: "All", value: ALL },
  ...values
    .filter((v) => typeof v === "string" && v.trim().length > 0)
    .map((v) => ({ label: v, value: v.toLowerCase() })),
];

/* ═══════════════════════════════════════════════════════════════════════ */
/*  MAIN COMPONENT                                                        */
/* ═══════════════════════════════════════════════════════════════════════ */

const VariantPricesSection: React.FC<Props> = ({
  modelName,
  cityName,
  fuelTypes,
  transmissions,
  variants,
  aside,
}) => {
  const fuelTabs = useMemo(() => buildTabs(fuelTypes), [fuelTypes]);
  const transmissionTabs = useMemo(
    () => buildTabs(transmissions),
    [transmissions],
  );

  const [fuelTab, setFuelTab] = useState<TabValue>(ALL);
  const [transmissionTab, setTransmissionTab] = useState<TabValue>(ALL);
  const [openId, setOpenId] = useState<number | null>(
    variants[0]?.variantId ?? null,
  );

  const filtered = useMemo(() => {
    return variants.filter((v) => {
      const fuelMatch = fuelTab === ALL || v.fuelType.toLowerCase() === fuelTab;
      const txMatch =
        transmissionTab === ALL ||
        v.transmission.toLowerCase() === transmissionTab;
      return fuelMatch && txMatch;
    });
  }, [variants, fuelTab, transmissionTab]);

  const headingSuffix = cityName ? ` in ${cityName}` : "";

  return (
    <section className="pt-4 md:pt-6">
      <div className="flex max-lg:flex-col gap-5 lg:gap-6 xl:gap-10">
        {/* ── Left column ─────────────────────────────────────────── */}
        <div className="max-w-[1024px] w-full">
          {/* Header */}
          <h2 className="text-lg md:text-2xl font-bold leading-[150%]">
            <span className="text-primary">{modelName || "Vehicle"}</span> on
            road price
          </h2>

          {/* ── Sticky filter bar ──────────────────────────────────── */}
          <div className=" bg-white pt-2 pb-1">
            <div className="space-y-3 sm:space-y-4">
              {/* Fuel — underline tabs */}
              {fuelTabs.length > 1 && (
                <UnderLineTabs
                  tabs={fuelTabs}
                  activeTab={fuelTab}
                  onChange={setFuelTab}
                />
              )}

              {/* Transmission — pill tabs */}
              {transmissionTabs.length > 1 && (
                <div>
                  <CommonTabs
                    tabs={transmissionTabs}
                    activeTab={transmissionTab}
                    onChange={setTransmissionTab}
                  />
                  <div className="w-full h-px bg-gray-200 mt-1" />
                </div>
              )}
            </div>
          </div>

          {/* ── Variant Cards ──────────────────────────────────────── */}
          <div className="space-y-3 pt-2 sm:pt-3 lg:px-1">
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-sm text-gray-400">
                  No variants match the selected filters.
                </p>
              </div>
            ) : (
              filtered.map((variant) => (
                <VariantCard
                  key={variant.variantId}
                  variant={variant}
                  isOpen={openId === variant.variantId}
                  onToggle={() =>
                    setOpenId((prev) =>
                      prev === variant.variantId ? null : variant.variantId,
                    )
                  }
                />
              ))
            )}
          </div>
        </div>

        {/* ── Right aside ─────────────────────────────────────────── */}
        {aside && (
          <aside className="flex flex-col gap-10 lg:gap-5 lg:sticky lg:top-[10%] lg:self-start w-full lg:w-auto">
            {aside}
          </aside>
        )}
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════════ */
/*  VARIANT CARD                                                          */
/* ═══════════════════════════════════════════════════════════════════════ */

const VariantCard: React.FC<{
  variant: PriceVariantBreakdown;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ variant, isOpen, onToggle }) => {
  return (
    <div
      className={`
        rounded-lg transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
        ${
          isOpen
            ? "bg-white border border-gray-200 border-l-[3px] border-l-primary/85 shadow-sm"
            : "bg-[#F1F5F9] border border-transparent hover:bg-[#E8EEF5] hover:border-gray-200"
        }
      `}
    >
      {/* ── Card header (always visible) ──────────────────────────── */}
      <button
        type="button"
        className="w-full flex justify-between items-center cursor-pointer p-3 sm:p-4"
        onClick={onToggle}
      >
        {/* Left: variant info */}
        <div className="text-left min-w-0">
          <h4 className="text-[15px] sm:text-base font-semibold text-gray-900 leading-snug truncate">
            {variant.variantName}
          </h4>
          <div className="flex items-center gap-2.5 mt-1">
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-gray-500">
              <MdLocalGasStation className="text-sm text-gray-400" />
              {variant.fuelType}
            </span>
            <span className="w-[3px] h-[3px] rounded-full bg-gray-300" />
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-gray-500">
              <TbManualGearboxFilled className="text-sm text-gray-400" />
              {variant.transmission}
            </span>
          </div>
        </div>

        {/* Right: price + chevron */}
        <div className="flex items-center gap-3 flex-shrink-0 ml-3">
          {!isOpen && (
            <div className="text-right">
              <h3 className="text-base sm:text-lg font-bold text-primary tracking-tight tabular-nums">
                {formatINR(variant.onRoadPrice)}
              </h3>
              <p className="text-[11px] text-gray-400 mt-0.5">On-road price</p>
            </div>
          )}
          <span
            className={`text-gray-400 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <IoIosArrowForward className="rotate-90 text-base sm:text-lg" />
          </span>
        </div>
      </button>

      {/* ── Expandable breakdown ──────────────────────────────────── */}
      <div
        className={`
          overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="px-3 sm:px-4 pb-3 sm:pb-4">
          <div className="border-t border-gray-100 pt-3">
            {/* On-road price — hero row */}
            <PriceRow
              label="On-road price"
              value={formatINR(variant.onRoadPrice)}
              isHighlight
            />

            <div className="h-1" />

            {/* Breakdown rows */}
            <PriceRow
              label="Ex-Showroom"
              value={formatINR(variant.exShowroom)}
            />
            <PriceRow label="RTO" value={formatINR(variant.rto)} />
            <PriceRow label="Insurance" value={formatINR(variant.insurance)} />
            <PriceRow
              label="Statutory Fees"
              value={formatINR(variant.statutory)}
            />

            {/* EMI strip */}
            <div className="border-t border-dashed border-gray-200 mt-3 pt-3 flex justify-between items-center">
              <p className="text-[13px] text-gray-500">
                Get EMI:{" "}
                <span className="text-gray-900 font-semibold">
                  {variant.emi || "—"}
                </span>
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md
                           bg-primary/10 text-primary border border-primary/20
                           text-xs font-semibold cursor-pointer
                           hover:bg-primary/20 transition-colors duration-150"
              >
                <PiCalculatorLight className="text-base" />
                Calculate EMI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════ */
/*  PRICE ROW                                                             */
/* ═══════════════════════════════════════════════════════════════════════ */

const PriceRow: React.FC<{
  label: string;
  value: string;
  isHighlight?: boolean;
}> = ({ label, value, isHighlight = false }) => (
  <div className="flex justify-between items-center py-[5px]">
    <p
      className={`text-sm whitespace-nowrap ${
        isHighlight ? "text-gray-700 font-medium" : "text-gray-500"
      }`}
    >
      {label}
    </p>
    <p
      className={`whitespace-nowrap tabular-nums ${
        isHighlight
          ? "text-[15px] font-bold text-primary tracking-tight"
          : "text-sm text-gray-600 font-semibold"
      }`}
    >
      {value}
    </p>
  </div>
);

export default VariantPricesSection;
