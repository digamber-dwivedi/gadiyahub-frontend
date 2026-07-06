import {
  DealersIcon,
  EmiCalcIcon,
  ExpertInsightsIcon,
  FaqsIcon,
  WholeviewIcon,
} from "@/components/icons/Icon";
import React from "react";
import Link from "next/link";
import { RiExternalLinkLine } from "react-icons/ri";
import { IoCheckmarkSharp } from "react-icons/io5";

type MenuItem = {
  label: string;
  icon: React.ReactNode;
  href: string;
};

type DropDownProps = {
  onSelect: (label: string, href: string) => void;
  basePath?: string;
  currentTab?: string;
};

const DropDown: React.FC<DropDownProps> = ({
  onSelect,
  basePath = "",
  currentTab = "",
}) => {
  const menuItems: MenuItem[] = [
    {
      label: "Expert Insights",
      icon: <ExpertInsightsIcon />,
      href: "expert-insights",
    },
    {
      label: "360 View",
      icon: <WholeviewIcon />,
      href: "images?tab=view360",
    },
    {
      label: "EMI Calc",
      icon: <EmiCalcIcon />,
      href: "emi-calculate",
    },
    {
      label: "Dealers",
      icon: <DealersIcon />,
      href: "dealers-list",
    },
    {
      label: "FAQs",
      icon: <FaqsIcon />,
      href: "#faqs",
    },
  ];

  const isItemActive = (href: string) => {
    if (href.startsWith("#")) return false;
    return href === currentTab;
  };

  const getHref = (href: string) => {
    if (href.startsWith("/")) return href;
    if (href.startsWith("#")) return `${basePath}${href}`;
    return `${basePath}/${href}`;
  };

  return (
    <nav>
      <ul className="flex flex-col">
        {menuItems.map((item, index) => {
          const active = isItemActive(item.href);

          return (
            <li key={index} onClick={() => onSelect(item.label, item.href)}>
              <Link
                href={getHref(item.href)}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold
                           transition-all duration-150 group
                           ${
                             index !== menuItems.length - 1
                               ? "border-b border-gray-100"
                               : ""
                           }
                           ${
                             active
                               ? "bg-primary/10 text-primary border-l-[3px] border-l-primary"
                               : "text-gray-700 border-l-[3px] border-l-transparent hover:bg-primary/5 hover:text-primary"
                           }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0
                             transition-all duration-150
                             ${
                               active
                                 ? "bg-primary/20 text-primary"
                                 : "bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary"
                             }`}
                >
                  {item.icon}
                </span>

                <span className="flex-1 font-[500]">{item.label}</span>

                {active ? (
                  <IoCheckmarkSharp
                    size={17}
                    className="w-4 h-4 text-primary"
                  />
                ) : (
                  <RiExternalLinkLine
                    size={17}
                    className="text-gray-500 group-hover:text-primary transition-colors duration-150"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default DropDown;
