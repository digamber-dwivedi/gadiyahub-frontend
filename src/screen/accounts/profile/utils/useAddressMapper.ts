import { AddressItem } from "../type";

export const useAddressMapper = (data: any): AddressItem[] => {
  if (!Array.isArray(data)) return [];
  return data.map((addr: any) => ({
    id: addr.id,
    street: `${addr.addressLine1}, ${addr.addressLine2}`.trim(),
    pincode: addr.pincode.toString(),
    type:
      addr.addressType === 1
        ? "Home"
        : addr.addressType === 2
        ? "Office"
        : "Other",
  }));
};
