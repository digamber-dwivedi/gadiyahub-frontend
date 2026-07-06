import React from "react";
import DealerSectionHeader from "./common/DealerSectionHeader";

const DealersContentSection = () => {
  return (
    <section className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
      <DealerSectionHeader
        title="All Category dealers and showrooms"
        description=" GadiyaHub helps you find authorized car dealers and showrooms across
        India with ease. Explore listings from 50+ brands across 1,200+ cities,
        compare options, and connect with trusted dealers near you—all in one
        place."
      />
    </section>
  );
};

export default DealersContentSection;
