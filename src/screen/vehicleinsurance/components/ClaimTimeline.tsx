import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { claimProcedure } from "@/shared/constants/data/InsuranceData";
import { texts } from "@/shared/ui-texts/texts";


const ClaimTimeline = () => (
  <SectionWrapper className="sm:mt-8 mt-4">
    <SectionHeading
      subtitle={texts.vehicleInsurance.claimProcessSubtitle}
      title={texts.vehicleInsurance.claimProcessTitle}
      align="center"
      showUnderline
    />
    <div className="relative mt-5 place-items-center">
      <div className="border-l-2 border-gray-300 absolute left-1/2 transform -translate-x-1/2 h-full hidden md:block" />
      <div className="space-y-12  max-w-5xl">
        {claimProcedure.map((step, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={index}
              className={`md:flex md:items-center ${isLeft ? "md:justify-start" : "md:justify-end"} relative`}
            >
              <div
                className={`hidden md:block w-1/2 ${isLeft ? "text-right pr-8" : "text-left pl-8"}`}
              >
                <div className="bg-white shadow-md rounded-lg border sm:p-6 p-3 border-l-4 border-primary">
                  <h4 className="text-lg font-semibold text-primary">
                    {step.title}
                  </h4>
                  <p className="text-gray-700 text-sm mt-2">
                    {step.content}
                  </p>
                </div>
              </div>

              {/* Dot in center */}
              <div className="absolute left-1/2 transform -translate-x-1/2 bg-primary w-5 h-5 rounded-full z-10 hidden md:block" />

              {/* Mobile view */}
              <div className="md:hidden">
                <div className="bg-white shadow-md rounded-lg sm:p-6 p-3 border-l-4 border-primary">
                  <h4 className="text-lg font-semibold text-primary">
                    {step.title}
                  </h4>
                  <p className="text-gray-700 text-sm mt-2">
                    {step.content}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </SectionWrapper>
);

export default ClaimTimeline;
