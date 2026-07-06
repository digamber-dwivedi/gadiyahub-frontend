import { SectionWrapper } from "@/components/comman";
import { risksCovered, risksNotCovered } from "@/shared/constants/data/InsuranceData";
import { texts } from "@/shared/ui-texts/texts";

const RisksSection = () => (
  <SectionWrapper className="sm:mt-8 mt-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white border border-gray-200 shadow-md rounded-xl sm:p-6 p-3">
        <h2 className="text-lg sm:text-xl font-bold text-black border-b border-gray-300 pb-2 mb-4">
          {texts.vehicleInsurance.risksNotCoveredTitle}
        </h2>
        <ul className="list-disc list-inside text-gray-800 text-sm space-y-2">
          {risksNotCovered.map((risk, index) => (
            <li key={index}>{risk}</li>
          ))}
        </ul>
      </div>

      <div className="bg-white border border-gray-200 shadow-md rounded-xl sm:p-6 p-3">
        <h2 className="text-lg sm:text-xl font-bold text-black border-b border-gray-300 pb-2 mb-4">
          {texts.vehicleInsurance.risksCoveredTitle}
        </h2>
        <ul className="list-disc list-inside text-gray-800 text-sm space-y-2">
          {risksCovered.map((risk, index) => (
            <li key={index}>{risk}</li>
          ))}
        </ul>
      </div>
    </div>
  </SectionWrapper>
);

export default RisksSection;
