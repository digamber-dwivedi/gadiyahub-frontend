import React from "react";
import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { FaCarSide } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";
import { FaCrown } from "react-icons/fa6";

const variantsData = [
    {
        icon: <FaCarSide />,
        title: "Base Model",
        highlights: [
            "313cc Engine",
            "6-Speed Manual",
            "Essential Features Included",
        ],
    },
    {
        icon: <GiCarWheel />,
        title: "Performance Edition",
        highlights: [
            "Ride-by-Wire Throttle",
            "Sport-Tuned Suspension",
            "Enhanced Braking System",
        ],
    },
    {
        icon: <FaCrown />,
        title: "Premium Luxury",
        highlights: [
            "All Performance Features",
            "Premium Interior Materials",
            "Exclusive Technology",
        ],
    },
];

const VehicleVariants = () => {
    return (
        <SectionWrapper className="rounded-2xl !bg-white !border-0">
            {/* Heading */}
            <SectionHeading
                title="Available Variants"
                subtitle="Choose Your Perfect Match"
                align="center"
                showUnderline
            />

            {/* Top Overview Block */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-4 sm:mt-10 bg-white sm:p-6 rounded-2xl lg:shadow-md">
                {/* Left Content */}
                <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                        Choose Your Perfect Match
                    </h3>
                    <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
                        The <span className="font-semibold">BMW G 310 R</span> is available
                        in multiple well-equipped variants, each designed to cater to
                        different preferences and requirements. While all share the same
                        exceptional BMW build quality and design DNA, each variant offers a
                        different level of performance, features, and comfort.
                    </p>
                </div>

                {/* Right Image */}
                <div>
                    <img
                        src="/assets/ic_blog/demo-img.png"
                        alt="BMW Variants"
                        className="w-full object-cover rounded-2xl shadow-lg"
                    />
                </div>
            </div>

            {/* Variants Highlights */}
            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 gap-3 md:gap-8 text-center mt-12">
                {variantsData.map((variant, index) => (
                    <div key={index} className="space-y-3">
                        {/* Icon */}
                        <div className="flex justify-center">
                            <div className="h-14 w-14 flex items-center justify-center rounded-full bg-red-100 text-red-500 text-2xl">
                                {variant.icon}
                            </div>
                        </div>

                        {/* Title */}
                        <h4 className="font-semibold text-gray-900 sm:text-base text-sm md:text-lg">
                            {variant.title}
                        </h4>

                        {/* Highlights */}
                        <ul className="sm:text-sm text-xs text-gray-600 space-y-1">
                            {variant.highlights.map((item, i) => (
                                <li key={i}>✔ {item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default VehicleVariants;
