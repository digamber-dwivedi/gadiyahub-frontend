import React from "react";
import accordionData from "../InsuranceAccContent";
import { AccordionProps } from "@/types";
import { texts } from "@/shared/ui-texts/texts";

const InsuranceAccordion: React.FC<AccordionProps> = ({
  openIndex,
  toggleAccordion,
}) => (
  <div className="sm:mt-10 mt-4 space-y-2 place-items-center">
    <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 leading-snug text-center">
      <span className="text-sm font-semibold block uppercase tracking-widest text-gray-400">
        {texts.vehicleInsurance.insuranceDes}
      </span>
      <span className="font-extrabold text-primary">
        {texts.vehicleInsurance.neccesityInsurance}
      </span>
    </h2>
    <div className="sm:w-36 w-24 h-0.5 mx-auto bg-primary rounded-full"></div>

    <p className="mt-2 text-sm text-gray-600 max-w-xl mx-auto sm:mb-6 mb-4 px-4 text-center">
      {texts.vehicleInsurance.whyInsuranceMatters}
    </p>

    {accordionData.map((item, index) => (
      <div
        key={index}
        className={`collapse collapse-arrow border border-primary/40 bg-base-100 mb-3 rounded-box transition-shadow duration-300 max-w-7xl ${
          openIndex === index
            ? "shadow-[0_6px_0px_#20569C] border-primary/100"
            : " shadow-sm"
        }`}
      >
        <input
          type="checkbox"
          className="!p-3 sm:!min-h-[55px] !min-h-[30px]"
          checked={openIndex === index}
          onChange={() => toggleAccordion(index)}
        />
        <div
          className={`collapse-title sm:p-4 !p-3 sm:!min-h-[55px] !min-h-[30px] text-md font-medium ${
            openIndex === index ? "font-semibold text-primary" : "font-medium"
          }`}
        >
          {item.title}
        </div>
        <div className="collapse-content overflow-auto">
          <div
            className="text-gray-600 max-h-64 overflow-auto text-sm space-y-2"
            dangerouslySetInnerHTML={{ __html: item.html }}
          />
        </div>
      </div>
    ))}
  </div>
);

export default InsuranceAccordion;
