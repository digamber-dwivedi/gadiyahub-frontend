import React, { useMemo, useRef, useState } from "react";
import { SectionWrapper } from "@/components/comman";
import VariantCard from "../../../../components/ui/cards/VariantCard";
import SkeletonCard from "./SkeletonCard";
import { VariantListProps } from "./type";
import { FaCircleChevronRight } from "react-icons/fa6";
import { APP_ROUTES } from "@/shared/constants";

const VariantList: React.FC<VariantListProps> = ({
  vehicleName,
  variants = [],
  isLoading = false,
  modelSlug,
  categoryName,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sortedVariants = useMemo(
    () => [...variants].sort((a, b) => a.price - b.price),
    [variants],
  );

  const fuelTypes = useMemo(
    () =>
      Array.from(
        new Set(sortedVariants.map((v) => v.fuelType).filter(Boolean)),
      ),
    [sortedVariants],
  );

  const [activeFuel, setActiveFuel] = useState<string>("");

  const transmissionTypes = useMemo(() => {
    const list = activeFuel
      ? sortedVariants.filter((v) => v.fuelType === activeFuel)
      : sortedVariants;
    return Array.from(new Set(list.map((v) => v.transmission).filter(Boolean)));
  }, [activeFuel, sortedVariants]);

  const [activeTransmission, setActiveTransmission] = useState<string>("");

  const filteredVariants = sortedVariants.filter((v) => {
    return (
      (!activeFuel || v.fuelType === activeFuel) &&
      (!activeTransmission || v.transmission === activeTransmission)
    );
  });

  return (
    <SectionWrapper className="sm:mt-8 mt-5 sm:!p-5 border border-gray-200 bg-white rounded-xl shadow-sm">
      <h2 className="sm:text-2xl text-lg font-bold ">
        <span className="text-primary">{vehicleName}</span> Variants
      </h2>
      {/* <p className="text-[#6C6354] mt-1 mb-4">
        Total variants :- <span className="text-black font-medium">10</span>
      </p> */}

      <div
        ref={containerRef}
        className="grid grid-cols-1 gap-3 max-h-[500px] overflow-auto pt-4"
      >
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : filteredVariants.length ? (
          filteredVariants.map((variant) => (
            <VariantCard
              key={variant.id}
              variant={variant}
              modelSlug={modelSlug}
              categoryName={categoryName}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 py-6">
            No variants found for selected filters
          </p>
        )}
      </div>

      <a
        href={`${APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(
          categoryName || "",
          modelSlug,
        )}`}
        className="text-primary font-semibold text-sm inline-flex items-center gap-2 mt-4"
      >
        View All Variants <FaCircleChevronRight />
      </a>
    </SectionWrapper>
  );
};

export default VariantList;
