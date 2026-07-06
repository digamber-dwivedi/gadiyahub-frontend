import React from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { criteriaList } from "../constants/loanEligibilityData";
import { bankProps } from "../type";

const LineSvg = () => (
  <span className="lg:block hidden">
    <svg width="123" height="12" viewBox="0 0 123 12" fill="none">
      <path
        className="group-hover:fill-[#FDDA60] duration-300"
        d="M0.67 6A5.33 5.33 0 0 0 6 11.33 5.33 5.33 0 0 0 11.33 6 5.33 5.33 0 0 0 6 .67 5.33 5.33 0 0 0 .67 6Zm111 0a5.33 5.33 0 0 0 5.33 5.33 5.33 5.33 0 0 0 5.33-5.33 5.33 5.33 0 0 0-5.33-5.33 5.33 5.33 0 0 0-5.33 5.33ZM6 7h111V5H6v2Z"
        fill="#20569c"
      />
    </svg>
  </span>
);

const CriteriaItem = ({ icon, title, desc, index }: any) => {
  const baseClass =
    index === 1 || index === 2
      ? "flex text-center sm:text-start flex-col sm:flex-row items-center gap-2 sm:gap-5 md:gap-[45px] group pb-6"
      : "flex text-center sm:text-start flex-col md:-translate-x-14 sm:flex-row items-center gap-2 sm:gap-5 md:gap-[45px] group pb-3";

  return (
    <div className={baseClass}>
      <LineSvg />
      <div className="group-hover:bg-[#FDDA60] shadow group-hover:shadow-[0px_4px_10px_#72632F] flex-shrink-0 duration-300 bg-white rounded-full w-14 h-14 sm:w-[68px] sm:h-[68px] flex items-center justify-center overflow-hidden">
        <Image
          src={icon}
          alt={title}
          width={40}
          height={40}
          className="sm:w-10 w-8 h-8 sm:h-10 object-contain"
        />
      </div>
      <div>
        <p className="text-primary text-sm sm:text-lg font-bold">{title}</p>
        <p className="pt-2 text-primary text-sm sm:text-base leading-[25px] max-w-[550px]">
          {desc}
        </p>
      </div>
    </div>
  );
};

const EligibilityCriteria: React.FC<bankProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper className="rounded-xl">
      <div className="max-w-[1175px] sm:py-6 md:py-15 relative mx-auto px-3 flex max-md:flex-col md:gap-8">
        {/* Heading for mobile */}
        <div className="md:hidden">
          <SectionHeading
            subtitle="Requirement"
            title="Loan Eligibility Criteria"
            showUnderline
            align="center"
          />
        </div>

        {/* Left Image with Skeleton Loader */}
        <div className="relative md:inline-block flex justify-center">
          {isLoading ? (
            <div className="hidden md:block w-[302px] h-[464px] lg:w-[410px] lg:h-[400px] bg-gray-200 animate-pulse rounded-xl" />
          ) : (
            images[0]?.url && (
              <Image
                src={images[0].url}
                alt="ring"
                width={410}
                height={400}
                className="hidden md:block w-[372px] h-[464px] lg:w-[510px] lg:h-[400px] object-contain top-[20%] lg:top-[10%]"
                data-aos="fade-right"
              />
            )
          )}
        </div>

        {/* Criteria List */}
        <div>
          {criteriaList.map((item, i) => (
            <CriteriaItem key={i} index={i} {...item} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default EligibilityCriteria;
