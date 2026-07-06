"use client";

import { SectionWrapper } from "@/components/comman";
import React, { JSX, useState } from "react";
import Link from "next/link";
import {
  FaCar,
  FaIdCard,
  FaCheckCircle,
  FaMoneyBill,
  FaBus,
  FaExchangeAlt,
  FaRegFileAlt,
  FaShieldAlt,
  FaPlusCircle,
  FaTimesCircle,
  FaPen,
  FaArrowRight,
} from "react-icons/fa";

// Type for each work item
interface WorkItem {
  title: string;
  desc: string;
  icon: JSX.Element;
  link: string;
}

// Data for works of RTA
const works: WorkItem[] = [
  {
    title: "Vehicle Registration",
    desc: "Registering new and existing vehicles and issuing registration certificates (RC).",
    icon: <FaCar className="text-xl text-white" />,
    link: "/rta-information/vehicle-registration",
  },
  {
    title: "Driving Licenses",
    desc: "Issuing, renewing, and updating driving licenses.",
    icon: <FaIdCard className="text-xl text-white" />,
    link: "/rta-information/driving-licenses",
  },
  {
    title: "Vehicle Fitness & Inspection",
    desc: "Checking vehicle roadworthiness and issuing fitness certificates.",
    icon: <FaCheckCircle className="text-xl text-white" />,
    link: "/rta-information/vehicle-fitness",
  },
  {
    title: "Issuing Transport Permits",
    desc: "Providing permits for commercial and public transport vehicles.",
    icon: <FaBus className="text-xl text-white" />,
    link: "/rta-information/transport-permits",
  },
  {
    title: "Managing Vehicle Tax",
    desc: "Collecting road tax and ensuring proper payment.",
    icon: <FaMoneyBill className="text-xl text-white" />,
    link: "/rta-information/vehicle-tax",
  },
  {
    title: "Transfer of Vehicle Ownership",
    desc: "Handling ownership transfer between buyers and sellers.",
    icon: <FaExchangeAlt className="text-xl text-white" />,
    link: "/rta-information/ownership-transfer",
  },
  {
    title: "Duplicate RC",
    desc: "Issuing duplicate registration certificates in case of loss or damage.",
    icon: <FaRegFileAlt className="text-xl text-white" />,
    link: "/rta-information/duplicate-rc",
  },
  {
    title: "NOC (No Objection Certificate)",
    desc: "Providing NOCs for vehicles moving out of state or for other legal purposes.",
    icon: <FaShieldAlt className="text-xl text-white" />,
    link: "/rta-information/noc",
  },
  {
    title: "Hypothecation (HP) Entry",
    desc: "Recording loans or financing details on the vehicle RC.",
    icon: <FaPlusCircle className="text-xl text-white" />,
    link: "/rta-information/hp-entry",
  },
  {
    title: "HP (Hypothecation) Cancellation",
    desc: "Removing financing details after the loan is cleared.",
    icon: <FaTimesCircle className="text-xl text-white" />,
    link: "/rta-information/hp-cancellation",
  },
  {
    title: "Endorsements in RC",
    desc: "Making corrections or updates in the registration certificate.",
    icon: <FaPen className="text-xl text-white" />,
    link: "/rta-information/rc-endorsement",
  },
];

const WorkOfRTA: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <SectionWrapper className="!bg-gradient-to-br from-blue-50 to-indigo-50 sm:rounded-2xl  sm:my-10 md:my-16 ">
      {/* Heading */}
      <div className="text-center mb-4 sm:mb-16">
        <h2 className="sm:text-2xl text-xl md:text-4xl font-bold text-gray-800">
          Work of <span className="text-primary">RTA</span>
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-lg">
          Managing vehicle registration, licenses, taxes, permits, and road
          safety efficiently.
        </p>
      </div>

      {/* Work Grid */}
      <div className="grid gap-3 md:gap-4 lg:gap-8 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {works.map((work, index) => (
          <div
            key={index}
            className={`relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform ${
              hoveredCard === index
                ? "shadow-primary/20 -translate-y-2"
                : "shadow-gray-200/50 hover:shadow-xl"
            }`}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className=" p-2 md:p-6 flex flex-col h-full">
              {/* Icon */}
              <div
                className={`md:mb-5 mb-2 sm:w-10 w-8 md:w-14 sm:h-10 h-8 md:h-14 max-sm:text-xs flex items-center justify-center rounded-xl transition-all duration-300 ${
                  hoveredCard === index
                    ? "bg-gradient-to-r from-primary to-blue-600 scale-110"
                    : "bg-gradient-to-r from-blue-500 to-primary"
                }`}
              >
                {work.icon}
              </div>

              {/* Title */}
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-3">
                {work.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-5 flex-grow max-sm:text-xs">{work.desc}</p>

              {/* Button (Next.js Link) */}
              <Link
                href={work.link}
                className={`relative cursor-pointer inline-flex items-center justify-start p-2 sm:px-5 sm:py-3 md:mt-4 overflow-hidden font-medium text-primary transition-all duration-300 ease-out rounded-lg group border border-primary/30 hover:border-primary hover:bg-gradient-to-r hover:from-primary/10 hover:to-blue-400/10 ${
                  hoveredCard === index
                    ? "bg-gradient-to-r from-primary/5 to-blue-400/5"
                    : "bg-white"
                }`}
              >
                <span className="relative text-sm font-semibold truncate">
                  <span className="max-md:hidden">Document Required &</span> More Details
                </span>

                {/* Arrow (default) */}
                <div
                  className={`absolute right-3 flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-white transition-all duration-300 ${
                    hoveredCard === index
                      ? "translate-x-10 opacity-0"
                      : "translate-x-0 opacity-100"
                  }`}
                >
                  <FaArrowRight className="text-xs" />
                </div>

                {/* Arrow (on hover) */}
                <div
                  className={`absolute right-3 flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white transition-all duration-300 ${
                    hoveredCard === index
                      ? "translate-x-0 opacity-100"
                      : "translate-x-10 opacity-0"
                  }`}
                >
                  <FaArrowRight className="text-xs" />
                </div>
              </Link>
            </div>

            {/* Bottom Gradient Line */}
            <div
              className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-blue-600 transition-all duration-300 ${
                hoveredCard === index ? "w-full" : "w-0"
              }`}
            />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default WorkOfRTA;
