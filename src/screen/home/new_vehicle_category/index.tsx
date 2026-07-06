// app/components/NewVehicleCategory.tsx (server component)
import React from "react";
import { SectionWrapper } from "@/components/comman";
import { texts } from "@/shared/ui-texts/texts";
import { CategoryCompProps } from "@/types";
import ResponsiveCategories from "./CategoryLists";

export default function NewVehicleCategory(props: CategoryCompProps) {
  const { perfectNew } = texts.home.sections.exploration;

  return (
    <SectionWrapper className="bg-gray-100 ">
      <div className="text-center sm:mb-5 mb-3">
        <h1
          className={`text-base sm:text-xl lg:text-2xl font-extrabold inline bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent 
          `}
        >
          {perfectNew}
        </h1>
        <p className="text-xs sm:text-sm text-gray-700">
          हर तरह की गाड़ियों की जानकारी , एक ही जगह
        </p>
      </div>
      <ResponsiveCategories categories={props.categories || []} />
    </SectionWrapper>
  );
}
