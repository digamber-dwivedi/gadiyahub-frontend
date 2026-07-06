"use client";

import { SectionWrapper } from "@/components/comman";
import Link from "next/link";
import { FaCarSide, FaClock, FaIdCard, FaUsers } from "react-icons/fa";
import { quickTips } from "../constants/TestDrivePageData";

const TestDriveGuide = () => {
  return (
    <>
      <div id="test-drive" />
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
      <SectionWrapper className="bg-gray-50 rounded-xl flex flex-col md:flex-row items-center gap-6">
        {/* Left Side - Content */}
        <div className="md:w-1/2 space-y-3 max-sm:flex flex-col items-center">
          <div className="inline-block">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              🚘 New Car Test Drive
            </h2>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
          </div>
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base md:text-xl font-semibold">
              Complete Guide for First-Time Buyers
            </h3>
            <p className="text-sm md:text-base">
              Experience your car before buying! Understand comfort, handling, and performance in real conditions.
            </p>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>Know what to carry before a test drive</li>
              <li>How to book a test drive online or at a showroom</li>
              <li>Check comfort, performance & practicality</li>
              <li>Understand dealer interaction & FAQs</li>
            </ul>
            <Link
              href="/new-vehicle-guide/test-drive-guide"
              className="inline-block bg-primary text-white px-5 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
            >
              Read Full Guide
            </Link>
          </div>
        </div>
        {/* Right Side - Image */}
        <div className="md:w-1/2 text-center mt-4 md:mt-0">
          {/* Quick Tips */}
          <div className="bg-gradient-to-r from-secondary to-primary text-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg">
            <h2 className="text-lg sm:text-2xl font-semibold text-center mb-5 sm:mb-6">
              ✅ Quick Test Drive Checklist
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-6">
              {quickTips.map((tip, i) => (
                <div
                  key={i}
                  className="bg-white/20 p-3 sm:p-4 rounded-xl text-center flex flex-col items-center justify-center backdrop-blur-sm transition hover:bg-white/30"
                >
                  <tip.icon className="text-2xl sm:text-3xl mb-2" />
                  <p className="text-xs sm:text-sm font-medium leading-snug">
                    {tip.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default TestDriveGuide;
