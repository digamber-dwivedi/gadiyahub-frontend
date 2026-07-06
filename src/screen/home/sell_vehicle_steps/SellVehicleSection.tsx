import SellVehicleStepsClient from "./SellVehicleStepsClient";

type SellVehicleStepsProps = {
  images: {
    url: string;
    altText: string;
    mediaKey: string;
  }[];
};

export default function SellVehicleSteps({ images }: SellVehicleStepsProps) {
  return <SellVehicleStepsClient images={images} />;
}
