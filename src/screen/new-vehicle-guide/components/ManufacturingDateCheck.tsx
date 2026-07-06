"use client";

import { SectionWrapper } from '@/components/comman';
import React from 'react';

const ManufacturingDateCheck = () => {
  const checklist = [
    {
      title: "Windows / Glass",
      desc: "A small code is printed at the corners, which indicates the manufacturing date.",
    },
    {
      title: "Tyres",
      desc: (
        <>
          Look for the 4-digit DOT code. <br />
          Example: <b>3523</b> → means 35th week of 2023.
        </>
      ),
    },
    {
      title: "Seat Belts",
      desc: "The month and year are mentioned at the back of the belt.",
    },
    {
      title: "Battery",
      desc: "The manufacturing date is printed on the sticker.",
    },
  ];

  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <div id="manufacturing" />
      <SectionWrapper className="bg-white !border-0 !mt-6 sm:!mt-10 px-4 sm:px-6 py-6 sm:py-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Section */}
        <div className="space-y-3 sm:space-y-4">
          <div className="inline-block">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              🛠️ Check the Manufacturing Date of Parts
            </h2>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
          </div>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            While taking delivery of your car, don’t just inspect the body — always
            verify the manufacturing date of all major parts. This ensures that the
            vehicle has brand-new components and no old stock has been fitted.
          </p>

          {/* Checklist */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-primary">
              🔍 What to Check?
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {checklist.map((item, index) => (
                <div key={index} className="flex items-start gap-2 sm:gap-3">
                  <span className="text-green-600 text-base sm:text-lg">✅</span>
                  <p className="text-gray-700 text-sm sm:text-base">
                    <b className='text-primary'>{item.title}</b>
                    <br />
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section Image */}
        <div className="flex justify-center mt-4 md:mt-0">
          <img
            src="/assets/ic_guide/manufacturing-img.png"
            alt="Manufacturing Date"
            className="w-full max-w-[350px] sm:max-w-[450px] h-auto rounded-lg"
          />
        </div>
      </SectionWrapper>
    </>
  );
};

export default ManufacturingDateCheck;
