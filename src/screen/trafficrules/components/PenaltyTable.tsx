import { SectionWrapper } from "@/components/comman";
import { texts } from "@/shared/ui-texts/texts";
import React from "react";
import { penalties } from "../constant/penaltiesData";

const PenaltyTable = () => {
  const { trafficRule } = texts;

  return (
    <SectionWrapper className="bg-white border border-gray-200 rounded-lg my-6 p-4">
      <h2 className="text-md sm:text-xl lg:text-2xl font-extrabold text-primary border-l-4 border-primary pl-1 mb-4">
        {trafficRule.offences}{" "}
        <span className="text-black">{trafficRule.penalties}</span>
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 text-sm sm:text-base">
          <thead className="bg-primary text-white">
            <tr>
              <th className="sm:px-4 px-2 sm:py-3 py-2 text-left border text-[12px] sm:tex-sm border-gray-300">
                {trafficRule.offence}
              </th>
              <th className="sm:px-4 px-2 sm:py-3 py-2 text-left border text-[12px] sm:tex-sm border-gray-300">
                {trafficRule.penalty}
              </th>
            </tr>
          </thead>
          <tbody>
            {penalties.map((item, index) => (
              <tr
                key={index}
                className="border-t border-gray-300 hover:bg-primary/10 transition"
              >
                <td className="sm:px-4 px-2 sm:py-3 py-2 whitespace-pre-line text-xs sm:text-sm border border-gray-300 font-medium text-gray-800">
                  {item.offence}
                </td>
                <td className="sm:px-4 px-2 sm:py-3 py-2 whitespace-pre-line text-xs sm:text-sm border border-gray-300 text-gray-700">
                  {item.penalty}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionWrapper>
  );
};

export default PenaltyTable;
