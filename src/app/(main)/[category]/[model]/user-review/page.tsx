import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import ReviewMainSection from "@/screen/model-detailsV2/review-section/model-user-review/ReviewMainSection";
import React from "react";
const page = () => {
  return (
    <div className="px-3 relative">
      {/* User Review section  */}

      <div>
        <CommonHeadCard
          title="Tata Nexon User Review"
          description="Tata Nexon has received mostly positive user reviews, with an average rating of around 4.5/5. Users highly appreciate its strong build quality and 5-star safety rating, making it a reliable choice for families. The car offers good comfort and smooth ride quality, especially on long drives and rough roads. Its stylish design and modern features like the infotainment system and digital display are also well liked. However, some users mention slightly lower city mileage, limited rear visibility, and occasional service-related issues. Overall, Tata Nexon is considered a safe, comfortable, and value-for-money SUV."
        />
      </div>

      <ReviewMainSection />

      {/* ── Model Compare section ─────────────────────────────────── */}
      {/* {model && <ModelCompareSection data={model} />} */}
    </div>
  );
};

export default page;
