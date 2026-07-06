import { SectionWrapper } from "@/components/comman";
import { premiumFactors } from "@/shared/constants/data/InsuranceData";
import { texts } from "@/shared/ui-texts/texts";

const PremiumFactors = () => (
  <SectionWrapper className="bg-gray-100 sm:mt-8 mt-4 rounded-lg">
    <div>
      <h2 className="text-center text-2xl sm:text-3xl font-bold text-primary mb-10">
        {texts.vehicleInsurance.premiumFactorsTitle}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {premiumFactors.map((factor, index) => (
          <div
            key={index}
            className="bg-white shadow-md border-t-4 border-primary rounded-xl p-4 text-center space-y-3"
          >
            <div className="flex justify-center">{factor.icon}</div>
            <h3 className="font-semibold text-base sm:text-lg">
              {factor.title}
            </h3>
            <p className="text-sm text-gray-700">{factor.description}</p>
          </div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default PremiumFactors;
