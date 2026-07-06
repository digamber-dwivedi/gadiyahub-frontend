import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import ExpertInsightsTabs from "@/screen/model-detailsV2/model-expertinsights/common/ExpertInsightsTabs";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import React from "react";

const page = () => {
  return (
    <section className="px-4 py-5 sm:py-6 flex flex-col gap-10 md:gap-[60px]">
      <CommonHeadCard
        title="Tata Nexon Expert Insights"
        description="The Tata Nexon is a popular compact SUV known for its strong safety rating, comfortable ride, and modern features. It offers petrol, diesel, and CNG options, along with a stylish design and tech-rich cabin. While not very sporty, it stands out as a reliable, family-friendly car with great value for money."
      />

      <ExpertInsightsTabs />
    </section>
  );
};

export default page;
