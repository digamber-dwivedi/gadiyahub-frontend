import DesktopBanner from "./DesktopBanner";
import MobileBanner from "./MobileBanner";
import VehicleTypeList from "./VehicleTypeList";
import { BannerProps } from "./types";

export default function Banner({
  desktopImages,
  mobileImages,
  vehicleTypeImages,
  categories
}: BannerProps) {
  return (
    <>
      <DesktopBanner desktopImages={desktopImages} categories={categories}/>
      <MobileBanner mobileImages={mobileImages} />
      <VehicleTypeList vehicleTypeImages={vehicleTypeImages} />
    </>
  );
}
