"use client";
import React, { useState, useEffect } from "react";
import UsedHeading from "../../components/ui/heading/UsedHeading";
import { whyChooseData } from "@/components/mapping/Helper";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

interface WhyChooseItem {
  id: number;
  title: string;
  description: string;
  icon: IconType;
}

const WhyChoose: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isExpanded = visibleCount >= whyChooseData.length;

  const visibleData: WhyChooseItem[] = isMobile
    ? whyChooseData.slice(0, visibleCount)
    : whyChooseData;

  return (
    <section id="whychoose" className="w-full px-4 py-[60px] md:py-20">
      <div className="w-full max-w-[1280px] mx-auto flex flex-col gap-[30px] md:gap-10">
        <div>
          <UsedHeading heading="Why Choose GadiyaHub ?" />
          <p className="text-[#6C6354] text-sm md:text-base pt-1">
            Sell your vehicle faster and smarter with our trusted platform.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {visibleData.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id ?? item.title}
                className="w-full lg:max-w-[420px] flex max-md:flex-col gap-[14px] md:gap-4 px-3 py-5 md:px-4 md:py-6 hover:bg-[#E8EEF5] duration-300 rounded-xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] bg-white"
              >
                <div className="w-10 h-10 p-[10px] flex justify-center items-center bg-primary rounded-full">
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-lg md:text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="text-[#6C6354] text-sm leading-[150%]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {isMobile && (
          <div className="flex justify-center">
            {!isExpanded ? (
              <button
                onClick={() => setVisibleCount(whyChooseData.length)}
                className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-medium"
              >
                Load More
              </button>
            ) : (
              <button
                onClick={() => setVisibleCount(3)}
                className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-medium"
              >
                Show Less
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default WhyChoose;
