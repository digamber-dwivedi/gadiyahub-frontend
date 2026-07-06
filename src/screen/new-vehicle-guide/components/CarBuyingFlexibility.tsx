// components/CarBuyingFlexibility.tsx
import { SectionWrapper } from "@/components/comman";
import Image from "next/image";
import Link from "next/link"; // 👈 import link
import { FaCar, FaCheckCircle } from "react-icons/fa";
import { FaAnglesRight } from "react-icons/fa6";
import { finalTips, infoCards } from "../constants/CarBuyingChecklist";

export default function CarBuyingFlexibility() {
    return (
        <>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" id="flexibility"  />

            <SectionWrapper className="rounded-2xl !bg-base-100 !border-0">
                
                {/* Heading */}
                <div className="max-w-6xl mx-auto text-center mb-6 sm:mb-12">
                    <div className="relative">
                        <h2 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center justify-center gap-2">
                            Car Buying Flexibility – Dealer,
                            Loan & Insurance
                        </h2>
                        <span className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-primary rounded"></span>
                    </div>
                    <p className="text-base-content/80 mt-4 max-sm:text-sm">
                        Maximize your savings and make{" "}
                        <span className="text-primary font-medium">informed decisions</span>{" "}
                        when purchasing your next car
                    </p>
                </div>
                {/* Info Cards */}
                <div className="space-y-6 md:space-y-16">
                    {infoCards.map((card, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 lg:gap-10 items-center"
                        >
                            {/* Image */}
                            <div className={` max-md:hidden ${index % 2 === 1 ? "md:order-2" : ""}`}>
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="object-cover rounded-2xl w-full max-w-[650px] max-h-[350px]"
                                />
                            </div>
                            {/* Text */}
                            <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                                <div className="inline-block">
                                    <h3 className="text-sm md:text-xl lg:text-2xl font-semibold text-primary ">
                                        {card.title}
                                    </h3>
                                     <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full !mb-3" />
                                </div>
                                <p className="text-sm lg:text-base leading-relaxed mb-2">
                                    {card.description}
                                </p>
                                {card.extra && (
                                    <ul className="text-sm lg:text-base  leading-relaxed mb-4 list-disc list-inside space-y-1">
                                        {card.extra.split("\n").map((point, index) => (
                                            <li key={index}>{point}</li>
                                        ))}
                                    </ul>
                                )}
                                {/* 👇 Button for loan/insurance only */}
                                {card.link && (
                                    <Link
                                        href={card.link}
                                        className="bg-[#20569CCC] max-sm:text-xs border mt-0 mb-4 border-[#20569CCC] shadow-[0px_4px_12.5px_0px_#4E756685] hover:text-[#20569CCC] text-white inline-flex items-center gap-2 p-2 text-sm lg:px-6 lg:py-3 rounded-2xl font-semibold hover:bg-gray-100 transition"
                                    >
                                        {card.linkText}  <FaAnglesRight />
                                    </Link>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                {/* Final Tips */}
                <div className="mt-6 lg:mt-20 border border-gray-400 text-primary rounded-2xl shadow p-4 lg:p-8">
                    <h3 className="md:text-xl text-lg lg:text-3xl font-bold mb-2 sm:mb-4 md:mb-8 flex items-center gap-2">
                        <span className="text-base md:text-lg">⭐</span> Final Tips for Smart Car Buying
                    </h3>
                    <div className="md:grid flex max-md:overflow-auto md:grid-cols-3 gap-4 lg:gap-6">
                        {finalTips.map((tip, idx) => (
                            <div
                                key={idx}
                                className="bg-white/10 max-md:min-w-[230px] backdrop-blur-sm p-3 lg:p-6 rounded-xl shadow-lg hover:scale-105 transition-transform border border-gray-300"
                            >
                                <div className="text-xl lg:text-3xl mb-3">{tip.icon}</div>
                                <h4 className="text-sm sm:text-base lg:text-lg font-semibold mb-2">{tip.title}</h4>
                                <p className="text-sm sm:text-base text-black">{tip.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
