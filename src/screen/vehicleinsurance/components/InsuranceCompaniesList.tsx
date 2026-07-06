import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { useStaticPagePlacement } from "@/redux/services/content";
import { texts } from "@/shared/ui-texts/texts";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const InsuranceCompaniesList = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.VEHICLE_INSURANCE,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);
  const insuranceCompanies = sectionsMap["Insurance Companies"] || [];

  return (
    <SectionWrapper className="bg-gray-100 sm:mt-10 mt-4 rounded-lg">
      <SectionHeading
        subtitle={texts.vehicleInsurance.popular}
        title={texts.vehicleInsurance.companies}
        align="center"
        showUnderline
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:gap-6 gap-3">
        {insuranceCompanies.map((company, index) => (
          <div
            key={index}
            className="flex items-center gap-4 md:p-4 p-2 shadow-md rounded-lg cursor-pointer bg-white"
          >
            <img
              src={company.url}
              alt={company.altText}
              className="md:w-16 w-10 h-10 md:h-16 object-contain rounded"
            />
            <span className="text-sm sm:text-base font-medium text-gray-800">
              {company.altText}
            </span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default InsuranceCompaniesList;
