import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import SafetyRatingDesktop from "./SafetyRatingDesktop";
import SafetyRatingMobile from "./SafetyRatingMobile";

const SafetyRating = ({
  initialVehicles = [],
}: {
  initialVehicles?: any[];
}) => {
  return (
    <SectionWrapper>
      <SectionHeading
        subtitle={"Top Rating Cars"}
        title={"Bharat NCAP 5-Star"}
        align="center"
        showUnderline
      />

      {/* Desktop */}
      <SafetyRatingDesktop initialVehicles={initialVehicles} />

      {/* Mobile */}
      <SafetyRatingMobile initialVehicles={initialVehicles} />
    </SectionWrapper>
  );
};

export default SafetyRating;
