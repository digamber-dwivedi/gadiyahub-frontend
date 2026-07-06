import React from "react";
import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { FiMonitor, FiMusic, FiShield } from "react-icons/fi";

// Features data
const featuresData = [
    {
        icon: <FiMonitor />,
        title: "Digital Cockpit",
        description:
            "Fully digital LCD instrument cluster with clear ride info display.",
    },
    {
        icon: <FiMusic />,
        title: "Premium Feel",
        description:
            "High-quality materials and modern ergonomics for comfortable rides.",
    },
    {
        icon: <FiShield />,
        title: "Safety Suite",
        description:
            "Dual-channel ABS, disc brakes, and advanced safety systems.",
    },
];

const VehicleFeaturesSafety = () => {
    return (
        <SectionWrapper className="rounded-2xl lg:my-16">
            {/* Section Heading */}
            <SectionHeading
                title="Features & Safety"
                subtitle="Discover More"
                align="center"
                showUnderline
            />

            {/* Top Description with Image */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-8">
                {/* Content */}
                <div className="bg-white rounded-2xl shadow-md p-2 lg:p-6 space-y-2 lg:space-y-5">
                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
                        Cutting-Edge Technology
                    </h3>
                    <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
                        The <span className="font-semibold">BMW G 310 R</span> comes equipped with
                        advanced technology features to enhance convenience and safety. Its
                        fully digital LCD instrument cluster keeps the rider updated with
                        real-time information like speed, fuel, and gear position.
                    </p>

                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
                        Safety First
                    </h3>
                    <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
                        Safety is a priority with BMW, and the G 310 R ensures maximum rider
                        confidence. It is equipped with dual-channel ABS, disc brakes on
                        both wheels, and strong chassis stability. These features provide
                        better handling, precise braking, and enhanced road safety in all
                        conditions.
                    </p>
                </div>
                {/* Image */}
                <div>
                    <img
                        src="/assets/ic_blog/demo-img.png"
                        alt="BMW Features & Safety"
                        className="w-full rounded-2xl shadow-lg object-cover"
                    />
                </div>
            </div>

            {/* Bottom Feature Highlights (Using Map) */}
            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 gap-3 md:gap-8 text-center mt-4 md:mt-12">
                {featuresData.map((feature, index) => (
                    <div key={index} className="space-y-3">
                        <div className="flex justify-center">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-red-100 text-red-500 text-2xl">
                                {feature.icon}
                            </div>
                        </div>
                        <h4 className="font-semibold text-gray-900 max-lg:text-sm max-sm:text-xs">{feature.title}</h4>
                        <p className="sm:text-sm text-xs text-gray-600">{feature.description}</p>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default VehicleFeaturesSafety;