import { useState } from "react";
import { useUserAddress, useUpdateUserAddress } from "@/redux/services/account";
import showToast from "@/shared/utils/toast";
import { fetchLatLng } from "@/shared/utils/fetchLatLng";

export const useAddressForm = (cityData: any, onCloseModel: () => void) => {
  const [loading, setLoading] = useState(false);
  const [createAddress] = useUserAddress();
  const [updateAddress] = useUpdateUserAddress();

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const location = await fetchLatLng(values.city, values.district, values.state);
      if (!location) {
        showToast.error("Unable to fetch coordinates");
        setLoading(false);
        return;
      }

      const cityObj = cityData?.data?.find((c: any) => c.name === values.city);
      const payload = {
        addressLine1: values.street,
        addressLine2: `${values.city}, ${values.district}, ${values.state}`,
        pincode: Number(values.pincode),
        latitude: location.latitude,
        longitude: location.longitude,
        locationDetailId: cityObj?.id || 0,
      };

      if (values.id) {
        await updateAddress({ id: values.id, ...payload }).unwrap();
        showToast.success("Address updated successfully!");
      } else {
        await createAddress(payload).unwrap();
        showToast.success("Address saved successfully!");
      }

      onCloseModel();
    } catch (err) {
      console.error("Save/Update error:", err);
      showToast.error("Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  return { handleSubmit, loading };
};
