export const mapAddressData = (data: any) => {
  if (!data) {
    return {
      id: 0,
      street: "",
      pincode: "",
      state: "",
      district: "",
      city: "",
    };
  }

  const addressLine1 = data.addressLine1 || "";
  const pincode =
    data.pincode !== undefined && data.pincode !== null
      ? String(data.pincode)
      : "";

  const parts = (data.addressLine2 || "")
    .split(",")
    .map((p: string) => p.trim())
    .filter(Boolean);

  const city = parts[0] ?? "";
  const district = parts[1] ?? "";
  const state = parts[2] ?? "";

  return {
    id: data.id ?? 0,
    street: addressLine1,
    pincode,
    state,
    district,
    city,
  };
};

export const findByName = (list: any[] = [], name?: string) =>
  list.find(
    (it) => String(it?.name ?? "").trim() === String(name ?? "").trim()
  );

export const findNameById = (list: any[] = [], id?: string | number) =>
  list.find((it) => String(it?.id) === String(id))?.name ?? "";
