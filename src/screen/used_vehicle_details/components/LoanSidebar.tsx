"use client";
import React, { useState } from "react";
import { RippleButton } from "@/components/ui/button";
import { MdArrowRightAlt, MdGTranslate } from "react-icons/md";
import BankOfferModal from "@/screen/vehicle_details/BankOfferModal";
import Link from "next/link";
import { HiLightBulb } from "react-icons/hi2";
import { FaAward, FaUserShield } from "react-icons/fa";
import { BiSolidBadgeCheck } from "react-icons/bi";

interface LoanSidebarProps {
  vehicle?: {
    makerModel?: string;
    userId?: string;
    vehicleImages?: string[];
  };
}

export default function LoanSidebar({ vehicle }: LoanSidebarProps) {
  

  return (
    <div className="mx-auto bg-gradient-to-br p-2 from-blue-50 to-indigo-50 rounded-md sm:shadow-sm overflow-hidden border border-blue-100">
      {/* Info Box */}
      <div className="bg-white rounded-md shadow-sm p-2 sm:p-3 border-gray-100">
        <div className="flex items-start gap-2 mb-2">
          <div className="w-full">
            <h3 className="font-bold text-gray-800 text-base mb-1">
              Bank Vehicle Loan (Funding)
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed mt-2">
              Banks generally provide
              <span className="font-semibold text-blue-700">
                {" "}
                70% to 90% funding{" "}
              </span>
              on the on-road price of a new vehicle. The applicable interest
              rate typically ranges between
              <span className="font-semibold text-blue-700"> 13% to 19% </span>,
              depending on your financial profile and the bank’s internal
              policies.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-md px-2 py-1 border border-green-100">
                <p className="text-xs text-gray-600 mb-1">Funding</p>
                <p className="text-lg font-bold text-green-700">70% - 90%</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-md px-2 py-1 border border-purple-100">
                <p className="text-xs text-gray-600 mb-1">Interest Rate</p>
                <p className="text-lg font-bold text-purple-700">13% - 19%</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-300  h-[2px] w-full" />
        <div className="w-full">
          <h3 className="font-bold text-gray-800 text-base mt-2 ">
            Know Your Loan Eligibility{" "}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mt-1">
            Your loan eligibility and final interest rate depend entirely on
            your{" "}
            <span className="font-semibold text-blue-600">CIBIL Score</span> and
            overall financial profile.
          </p>
        </div>

        <div className="mt-2 bg-blue-50 rounded-lg p-2 border border-blue-100">
          <p className="text-sm text-gray-700">
            A
            <span className="font-semibold text-blue-700">
              {" "}
              higher CIBIL Score{" "}
            </span>
            improves your chances of receiving
            <span className="font-semibold"> higher funding </span>
            at a<span className="font-semibold"> lower interest rate</span>.
          </p>
        </div>
      </div>

      {/* Features List */}
      <div className="space-y-3 my-2 mt-3">
        <div className="flex items-start gap-2 py-1">
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
            <FaUserShield className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-sm mb-0.5">
              Vehicle Loan Guarantor Guide
            </h4>
            <p className="text-gray-600 text-xs">
              Understand the complete guarantor requirements and process.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 py-1">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
            <BiSolidBadgeCheck className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-sm mb-0.5">
              Important Tips for New Vehicle Loan
            </h4>
            <p className="text-gray-600 text-xs">
              Get expert tips to secure the best loan offers.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 py-1">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
            <FaAward className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-sm mb-0.5">
              Why Your CIBIL Score Matters
            </h4>
            <p className="text-gray-600 text-xs">
              Learn why your credit score plays a major role in loan approval.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <Link
        href={"/vehicle-loan"}
        className="w-full btn btn-primary max-sm:btn-sm py-1 flex items-center justify-center gap-1"
      >
        <span>View Full Details</span>
        <MdArrowRightAlt className="w-6 h-6 transition-transform" />
      </Link>

      {/* Footer Note */}
      <p className="text-center text-gray-700 text-xs flex items-center justify-center gap-2 mt-2">
        <HiLightBulb className="text-xl text-amber-500" />
        <span className="font-medium">
          Check your eligibility and get the best available interest rates
        </span>
      </p>
    </div>
  );
}
