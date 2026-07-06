"use client";
import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { imagesProps } from "../type";

type RTOCode = {
  code: string;
  state: string;
};

const rtoCodes: RTOCode[] = [
  { code: "AP", state: "Andhra Pradesh" },
  { code: "AR", state: "Arunachal Pradesh" },
  { code: "AS", state: "Assam" },
  { code: "BR", state: "Bihar" },
  { code: "CG", state: "Chhattisgarh" },
  { code: "GA", state: "Goa" },
  { code: "GJ", state: "Gujarat" },
  { code: "HR", state: "Haryana" },
  { code: "HP", state: "Himachal Pradesh" },
  { code: "JH", state: "Jharkhand" },
  { code: "KA", state: "Karnataka" },
  { code: "KL", state: "Kerala" },
  { code: "MP", state: "Madhya Pradesh" },
  { code: "MH", state: "Maharashtra" },
  { code: "MN", state: "Manipur" },
  { code: "ML", state: "Meghalaya" },
  { code: "MZ", state: "Mizoram" },
  { code: "NL", state: "Nagaland" },
  { code: "OD", state: "Odisha" },
  { code: "PB", state: "Punjab" },
  { code: "RJ", state: "Rajasthan" },
  { code: "SK", state: "Sikkim" },
  { code: "TN", state: "Tamil Nadu" },
  { code: "TS", state: "Telangana" },
  { code: "TR", state: "Tripura" },
  { code: "UP", state: "Uttar Pradesh" },
  { code: "UK", state: "Uttarakhand" },
  { code: "WB", state: "West Bengal" },

  // Union Territories
  { code: "AN", state: "Andaman and Nicobar Islands" },
  { code: "CH", state: "Chandigarh" },
  { code: "DH", state: "Dadra and Nagar Haveli and Daman and Diu" },
  { code: "DL", state: "Delhi" },
  { code: "JK", state: "Jammu & Kashmir" },
  { code: "LA", state: "Ladakh" },
  { code: "LD", state: "Lakshadweep" },
  { code: "PY", state: "Puducherry" },
];

const RTOSection: React.FC<imagesProps> = ({ images }) => {
  return (
    <SectionWrapper
      className=" relative bg-cover bg-center"
      style={{
        backgroundImage: images[0]?.url ? `url(${images[0].url})` : "",
      }}
    >
      <div className="relative z-10 mx-auto px-0 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-3 sm:mb-10">
          <h2 className="text-lg sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
            RTO Codes of India – State & Union Territories
          </h2>
          <p className="text-gray-600 mt-2 max-sm:text-xs">
            RTO codes are two-letter codes on vehicle plates that show the state
            or union territory of registration.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-6">
          {rtoCodes.map((item, idx) => (
            <a
              key={idx}
              href={`/rto/${item.code.toLowerCase()}`} // link to open state RTO details
              className="relative group flex items-center max-sm:justify-center justify-between bg-white rounded-lg max-sm:p-2 max-sm:py-2 sm:rounded-full shadow-md px-4  cursor-pointer overflow-hidden transition-all hover:shadow-lg"
            >
              {/* Code Circle */}
              <div className="flex items-center space-x-1 max-sm:flex-col max-sm:gap-2">
                <div className="sm:w-15 w-10 sm:h-15 h-10 rounded-full sm:-translate-x-4 bg-primary text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {item.code}
                </div>
                <span
                  className="font-medium text-gray-800 truncate max-sm:text-xs w-full text-center"
                  title={item.state}
                >
                  {item.state}
                </span>
              </div>

              {/* Arrow Icon on Hover */}
              <FaArrowRight className="text-primary max-sm:hidden opacity-0 group-hover:opacity-100 translate-x-2 transition-all duration-300" />
            </a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RTOSection;
