
import { SectionWrapper } from "@/components/comman";
import { CancellationInsurance, IMPORTANCEOFIRDA } from "@/shared/constants/data/InsuranceData";
import { texts } from "@/shared/ui-texts/texts";
const CancellationAndIRDA = () => (
  <SectionWrapper className="sm:mt-8 mt-4 bg-gray-100 rounded-lg">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white border border-gray-200 shadow-md rounded-xl sm:p-6 p-3">
        <h2 className="text-lg sm:text-xl font-bold text-primary border-b border-gray-300 pb-2 mb-4">
          {texts.vehicleInsurance.cancellation}
        </h2>
        {CancellationInsurance.map((section, i) => (
          <div key={i} className="sm:mb-6 mb-4">
            <h3 className="text-lg font-semibold mb-2">{section.heading}</h3>
            <ul className="list-disc ml-6 text-sm text-gray-700 space-y-1">
              {section.points.map((point, j) => (
                <li key={j}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 shadow-md rounded-xl sm:p-6 p-3">
        <h2 className="text-lg sm:text-xl font-bold text-primary border-b border-gray-300 pb-2 mb-4">
          {texts.vehicleInsurance.irdaImportance}
        </h2>
        {IMPORTANCEOFIRDA.map((section, i) => (
          <div key={i} className="sm:mb-6 mb-4">
            <h3 className="text-lg font-bold mb-2">{section.heading}</h3>
            <ul className="list-disc ml-6 text-sm text-gray-700 space-y-1">
              {section.points.map((point, j) => (
                <li key={j}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default CancellationAndIRDA;
