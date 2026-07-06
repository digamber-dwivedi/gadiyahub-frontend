import React from "react";
import { emiImpactData } from "./data/VarientsEmiData";

const ImpactEmi = () => {
  return (
    <section className="w-full  bg-white rounded-lg drop-shadow-sm p-[16px_12px] md:p-[20px_16px] xl:p-[24px_20px] flex flex-col gap-5 md:gap-6">
      {/* heading and desc  */}
      <div>
        <h2 className="text-xl md:text-2xl font-semibold leading-[140%] bg-gradient-to-r from-[#005DA7] to-[#6F43C0] bg-clip-text text-transparent">
          Understanding the Impact of EMIs
        </h2>

        <p className="text-sm md:text-base text-[#6C6354] leading-[140%] ">
          A comprehensive guide to how Equated Monthly Installments shape your
          financial health.
        </p>
      </div>

      {/* list of emi impacts  */}
      <div className="flex flex-col gap-5 xl:gap-8">
        {emiImpactData.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex sm:gap-3 max-lg:flex-col gap-2 border-t border-[#C1C7D3]/30 pt-3 "
            >
              {/* icon  */}
              <div className="flex max-lg:items-center gap-3">
                <div
                  className="w-7 sm:w-8 h-7 sm:h-8 flex items-center justify-center rounded-md px-1 sm:px-2"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <Icon className="text-lg" style={{ color: item.iconColor }} />
                </div>
                <h4
                  className="md:text-lg font-semibold lg:hidden"
                  style={{ color: item.titleColor }}
                >
                  {item.title}
                </h4>
              </div>
              {/* topics  */}
              <div className="flex flex-col">
                <h4
                  className="md:text-lg font-semibold hidden lg:block"
                  style={{ color: item.titleColor }}
                >
                  {item.title}
                </h4>

                <p className="text-sm xl:text-base text-[#424245] leading-[150%] font-normal ">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ImpactEmi;
