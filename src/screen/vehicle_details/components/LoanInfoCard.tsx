import {
  BankvehloanIcon,
  CibilscoreIcon,
  EligibilityIcon,
  LoanGuideIcon,
  LoanTipsIcon,
} from "@/components/icons/Icon";
import Link from "next/link";
import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoArrowUpOutline } from "react-icons/io5";

/** type for each list item */
type LoanLinkItem = {
  title: string;
  href: string;
  icon: React.ReactNode;
};

// props type define
type LoanInfoCardPremiumProps = {
  links?: LoanLinkItem[];
};

const LoanInfoCardPremium: React.FC<LoanInfoCardPremiumProps> = ({ links }) => {
  /** default data (fallback if no props passed) */
  const defaultLinks: LoanLinkItem[] = [
    {
      title: "Vehicle Loan Guarantor Guide",
      href: "/vehicle-loan",
      icon: <LoanGuideIcon />,
    },
    {
      title: "Important Tips for New Vehicle Loan",
      href: "/vehicle-loan",
      icon: <LoanTipsIcon />,
    },
    {
      title: "Why Your CIBIL Score Matters",
      href: "/vehicle-loan",
      icon: <CibilscoreIcon />,
    },
  ];

  const linkItems = links ?? defaultLinks;

  return (
    <section className="w-full xl:max-w-[443px] flex flex-col gap-4 md:gap-6 border border-[#E1E8ED] rounded-xl p-2 xl:p-4">
      {/* heading  */}
      <div>
        <div className="flex gap-3 items-center">
          <span>
            <BankvehloanIcon />
          </span>
          <h3 className="text-lg xl:text-xl font-bold leading-[150%]">
            Bank Vehicle Loan (Funding)
          </h3>
        </div>
        <p className="text-[#424245] text-sm leading-[150%] pt-[10px]">
          Banks generally provide 70% to 95% funding on the on-road price of a
          new vehicle. Interest rates range between 8.5% to 14%, depending on
          your profile.
        </p>
      </div>

      {/* funding range  */}
      <div className="flex gap-3 items-center pt-3">
        <span className="w-full xl:max-w-[195px] bg-[#F9FAFB] border border-[#F3F4F6] rounded-xl p-3 xl:p-4">
          <p className="text-[#424245] text-[10px] font-bold uppercase tracking-[0.5px] leading-[120%]">
            Funding Range
          </p>
          <h4 className="text-[#00875A] text-base xl:text-lg font-bold leading-[150%]">
            70% – 95%
          </h4>
        </span>

        <span className="w-full xl:max-w-[195px] bg-[#F9FAFB] border border-[#F3F4F6] rounded-xl p-3 xl:p-4">
          <p className="text-[#424245] text-[10px] font-bold uppercase tracking-[0.5px] leading-[120%]">
            Interest Rate
          </p>
          <h4 className="text-[#8E44AD] text-base xl:text-lg font-bold leading-[150%]">
            8.5% – 14%
          </h4>
        </span>
      </div>

      {/* Know Your Loan Eligibility */}
      <div className="flex flex-col gap-3">
        <div>
          <h4 className="text-sm xl:text-[15px] font-bold leading-[150%]">
            Know Your Loan Eligibility
          </h4>
          <p className="text-sm text-[#424245]">
            Your loan eligibility and final interest rate depend on your CIBIL
            Score and financial profile.
          </p>
        </div>

        <div className="bg-[#1A73E8]/5 border border-[#1A73E8]/10 rounded-xl text-[#1A73E8] text-xs sm:text-sm font-medium leading-[150%] flex items-center gap-2 sm:gap-3 p-3 xl:p-4">
          <span>
            <EligibilityIcon />
          </span>
          <p>
            A higher CIBIL Score improves your chances of getting higher funding
            at a lower interest rate.
          </p>
        </div>
      </div>

      {/* ✅ Mapped Links */}
      <ul className="flex flex-col gap-1">
        {linkItems.map((item, index) => (
          <li key={index}>
            <Link
              href={item.href}
              className="w-full text-sm font-medium leading-[120%] p-2 inline-flex items-center justify-between rounded-xl hover:bg-[#E8EEF5] duration-300 cursor-pointer"
            >
              <span className="inline-flex gap-3 items-center">
                {item.icon}
                {item.title}
              </span>
              <span>
                <IoIosArrowForward className="text-[#D1D5DB]" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* view details btn */}
      <div>
        <Link href="/vehicle-loan">
          <button className="w-full bg-primary rounded-lg inline-flex gap-3 items-center justify-center p-3 sm:p-4 text-white max-sm:text-[15px] font-medium group border border-primary duration-300 cursor-pointer h-[44px] sm:h-[48px] hover:bg-transparent hover:text-primary">
            View Full Details
            <span>
              <IoArrowUpOutline className="text-white rotate-90 transition-all duration-300 group-hover:text-primary" />
            </span>
          </button>
        </Link>
        <p className="text-[#424245]/60 text-xs font-medium leading-[150%] text-center pt-2">
          Check your eligibility and get the best available interest rates
        </p>
      </div>
    </section>
  );
};

export default LoanInfoCardPremium;
