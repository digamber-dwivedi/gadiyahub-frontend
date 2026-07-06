"use client";

import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { texts } from "@/shared";
import { useWebModelGallery } from "@/redux/services/new_vehicle";
import { VehicleGalleryCard, VehicleGallerySkeleton } from "@/components/ui";
import { vcGallerysliderBreakpoints } from "@/shared/constants";
import { VehicleGallery, VehicleGalleryProps } from "@/types/vehicle";

const chunkImages = (vehicles: VehicleGallery[]): VehicleGallery[][] => {
  const result: VehicleGallery[][] = [];
  const pattern = [1, 2];
  let i = 0;
  let index = 0;
  while (i < vehicles.length) {
    const size = pattern[index % pattern.length];
    result.push(vehicles.slice(i, i + size));
    i += size;
    index++;
  }
  return result;
};

export default function VehicleGallerySlider() {
  const { latestVehicles, gallery } = texts.home.sections.utilities;

  const { data, isLoading } = useWebModelGallery({
    categoryid: 3,
    params: {
      pageno: 1,
      pageSize: 5,
    },
  }) as { data?: VehicleGalleryProps; isLoading: boolean };

  const vehicles: VehicleGallery[] = data?.data || [];
  const chunks = chunkImages(vehicles);

  return (
    <SectionWrapper>
      <SectionHeading
        subtitle={latestVehicles}
        title={gallery}
        align="center"
        showUnderline
        titleAs="h2" // ✅ same level section
        subtitleAs="p"
      />

      <CustomSwiper<VehicleGallery[]>
        data={chunks}
        loading={isLoading}
        spaceBetween={5}
        breakpoints={vcGallerysliderBreakpoints}
        renderSlide={(group: any) => <VehicleGalleryCard group={group} />}
        loadingComponent={<VehicleGallerySkeleton />}
      />
    </SectionWrapper>
  );
}
