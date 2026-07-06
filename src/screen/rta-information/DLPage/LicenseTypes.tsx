import { SectionWrapper } from "@/components/comman";
import { FaBook, FaCar, FaBriefcase, FaGlobe } from "react-icons/fa";

const licenses = [
  {
    id: 1,
    title: "Learning License",
    description:
      "This is the first step to learn driving. It is valid for 6 months. You need address proof and pass the RTO test to apply.",
    icon: <FaBook size={24} />,
  },
  {
    id: 2,
    title: "Permanent License",
    description:
      "After 30 days of having a learning license, you can apply for a permanent license valid for 20 years to legally drive.",
    icon: <FaCar size={24} />,
  },
  {
    id: 3,
    title: "Commercial License",
    description:
      "Used for business and earning purposes. Needed for trucks, buses, taxis, etc. Requires medical fitness and RTO test.",
    icon: <FaBriefcase size={24} />,
  },
  {
    id: 4,
    title: "International License",
    description:
      "Allows you to drive in foreign countries. Valid for 1 year. Needs passport, visa, and medical certificate.",
    icon: <FaGlobe size={24} />,
  },
];

const LicenseTypes = () => {
  return (
    <SectionWrapper className="rounded-2xl relative bg-cover bg-center bg-[url('/assets/ic_rta/bg-hsrp-section.png')] my-6 sm:my-10">
      <div className="text-center mb-4 lg:mb-10">
        <p className="text-sm text-gray-500 uppercase">Best Solutions</p>
        <h2 className="text-xl lg:text-3xl font-bold text-primary">Types Of Licenses</h2>
      </div>

      <div className="max-w-6xl mx-auto grid min-[360px]:grid-cols-2 md:grid-cols-4 lg:gap-6 gap-2 lg:px-4">
        {licenses.map((license) => (
          <div
            key={license.id}
            className="group bg-white sm:p-3 p-2 lg:p-6 rounded-xl shadow-md hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
          >
            <div className="sm:w-12 w-10 sm:h-12 h-10 bg-blue-100 text-primary rounded-full flex items-center justify-center mb-2 md:mb-4 group-hover:bg-white group-hover:text-primary transition-colors duration-300">
              {license.icon}
            </div>
            <h3 className="font-bold text-sm sm:text-base lg:text-lg mb-2 md:mb-3 group-hover:text-white transition-colors text-primary duration-300">
              {license.title}
            </h3>
            <p className="lg:text-sm text-xs text-gray-600 group-hover:text-white transition-colors duration-300">
              {license.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default LicenseTypes;
