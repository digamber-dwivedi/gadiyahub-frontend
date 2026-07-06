"use client";

import {
  useGetCity,
  useGetDistrict,
  useGetState,
} from "@/redux/services/account";
import React, { useState } from "react";
import { SelectLocation } from "../form";

interface AddressModalProps {
  onClose: () => void;
  onSelectAddress: (address: string) => void;
}

const AddressModal: React.FC<AddressModalProps> = ({
  onClose,
  onSelectAddress,
}) => {
  const [stateId, setStateId] = useState<number>(0);
  const [districtId, setDistrictId] = useState<number>(0);
  const [cityId, setCityId] = useState<number>(0);

  const { data: stateData, isFetching: isFetchingState } = useGetState();
  const { data: districtData, isFetching: isFetchingDistrict } = useGetDistrict(
    { stateId: stateId || 0 },
    { skip: stateId === 0 }
  );
  const { data: cityData, isFetching: isFetchingCity } = useGetCity(
    { districtId: districtId || 0 },
    { skip: districtId === 0 }
  );

  const handleSubmit = () => {
    const selectedState =
      stateData?.data?.find((s: any) => s.id === stateId)?.name || "";
    const selectedDistrict =
      districtData?.data?.find((d: any) => d.id === districtId)?.name || "";
    const selectedCity =
      cityData?.data?.find((c: any) => c.id === cityId)?.name || "";

    const fullAddress = `${selectedCity}, ${selectedDistrict}, ${selectedState}`;
    onSelectAddress(fullAddress);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-md border border-primary relative">
        <h2 className="text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold">
          Select Address
        </h2>

        {/* State */}
        <SelectLocation
          name="state"
          label="State"
          options={
            stateData?.data?.map((s: any) => ({
              label: s.name,
              value: s.id,
            })) || []
          }
          loading={isFetchingState}
          disabled={false}
          onChange={(value) => {
            setStateId(Number(value));
            setDistrictId(0);
            setCityId(0);
          }}
        />

        {/* District */}
        <SelectLocation
          name="district"
          label="District"
          options={
            districtData?.data?.map((d: any) => ({
              label: d.name,
              value: d.id,
            })) || []
          }
          loading={isFetchingDistrict}
          disabled={!stateId}
          onChange={(value) => {
            setDistrictId(Number(value));
            setCityId(0);
          }}
        />

        {/* City */}
        <SelectLocation
          name="city"
          label="City"
          options={
            cityData?.data?.map((c: any) => ({
              label: c.name,
              value: c.id,
            })) || []
          }
          loading={isFetchingCity}
          disabled={!districtId}
          onChange={(value) => {
            setCityId(Number(value));
          }}
        />

        <button
          className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-full font-semibold shadow mt-3"
          onClick={handleSubmit}
          disabled={!cityId}
        >
          Submit
        </button>
        <button
          className="w-full border border-gray-300 py-3 rounded-full font-semibold mt-3"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddressModal;
