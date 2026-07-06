import { CarCardProps } from "@/types";

export const mapToCarCardProps = (item: any): CarCardProps => ({
  id: item.id,
  image: item.imageUrl ? `${item.imageUrl}` : "/no-image1.jpg",
  title: item.makerModel,
  price: item.amount / 100000, // price in lakhs
  year: item.manufacturingDateFormatted ?? "N/A",
  kms: `${item.odometerReading?.toLocaleString("en-IN")} Kms`,
  fuel: item.fuelType,
  transmission: item.bodyType,
  owner: item.ownerName,
  address: `${item.cityName}, ${item.districtName}, ${item.stateName}`,
  userId: item.userId,
  rcNumber : item.rcNumber
});
