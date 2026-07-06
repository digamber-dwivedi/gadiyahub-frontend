"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";
import {
    FaCarSide,
    FaListUl,
    FaMoneyCheckAlt,
    FaFileInvoiceDollar,
    FaCheckCircle,
    FaArrowRight,
} from "react-icons/fa";

const guideLinks = [
    { title: "Brand Popularity & Performance", href: "#brands", icon: <FaCarSide /> },
    { title: "Car Buying Flexibility", href: "#flexibility", icon: <FaFileInvoiceDollar /> },
    { title: "New Car Test Drive Why & how to Take it?", href: "#test-drive", icon: <FaCheckCircle /> },
    { title: "What is VIN & Why It's Important", href: "#vin", icon: <FaCheckCircle /> },
    { title: "Essential Car Buying Checklist", href: "#checklist", icon: <FaMoneyCheckAlt /> },
    { title: "Budget & Expenses Guide", href: "#budget", icon: <FaListUl /> },
    { title: "Family Size", href: "#family-size", icon: <FaMoneyCheckAlt /> },
    { title: "EMI & Income Guide", href: "#income", icon: <FaMoneyCheckAlt /> },
    { title: "Fuel Choice", href: "#fuel", icon: <FaCheckCircle /> },
    { title: "Bharat NCAP 5-star Rating Vehicle", href: "#bncap", icon: <FaCheckCircle /> },
    { title: "Resale Value", href: "#resale", icon: <FaCarSide /> },
    { title: "How to Identify Scratches", href: "#Identify", icon: <FaCheckCircle /> },
    { title: "Manufacturing Date of Parts", href: "#manufacturing", icon: <FaCheckCircle /> },
    { title: "Ground Clearance Guide", href: "#ground-clearance", icon: <FaCheckCircle /> },
    { title: "Delivery Day Checklist", href: "#delivery-day", icon: <FaCheckCircle /> },
    { title: "First 1-Year Driving & Usage Tips", href: "#driving-tips", icon: <FaCheckCircle /> },
];

const GuideHeader = () => {
    return (
        <SectionWrapper className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 !border-0 !my-0">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Left Content */}
                <div className="order-2 md:order-1">
                    <div className="inline-block mb-4 relative">
                        <h1 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-bold bg-gradient-to-r from-primary to-secondary mb-1 bg-clip-text text-transparent">
                            New Car Buying Guide – Step by Step
                        </h1>
                        <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
                    </div>

                    <div className="sm:space-y-4 space-y-2 mb-4">
                        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                            A new car is not just a machine. It's your safety, your family's happiness,
                            and the trust for the years ahead.
                        </p>
                        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                            When you hold the steering wheel, it's not just a journey – it becomes a part
                            of your children's laughter, family trips, and the security of your future.
                        </p>
                        <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                            <p className="text-secondary font-medium flex items-start gap-3 text-sm">
                                <span className="text-base sm:text-xl">👉</span>
                                <span>That's why choosing a car is not just a purchase – it's a thoughtful, respectful, and responsible decision.</span>
                            </p>
                        </div>
                    </div>
                    <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
                    <p className="text-sm my-3 text-center">Be a Smart Buyer — Follow These 16 Points!</p>
                    {/* Links Grid */}
                    <div className="grid md:grid-cols-2 gap-3">
                        {guideLinks.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.href}
                                className="flex items-center gap-2 p-3 rounded-xl bg-white  border border-gray-200 hover:shadow-md hover:bg-primary hover:text-white transition-all"
                            >
                                <span className="text-base sm:text-lg">{link.icon}</span>
                                <span className="text-sm sm:text-[13px] font-medium">{link.title}</span>
                                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Content - Image */}
                <div className="order-1 lg:order-2 relative">
                    <div className="relative mx-auto">
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-200 to-purple-200 rounded-3xl blur-lg opacity-50 max-lg:hidden"></div>
                        <img
                            src="/assets/ic_guide/guide-header.png"
                            alt="Car buying guide illustration"
                            className="relative w-full rounded-2xl"
                        />
                    </div>

                    {/* Floating elements for visual appeal */}
                    <div className="hidden lg:block absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
                    <div className="hidden lg:block absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default GuideHeader;