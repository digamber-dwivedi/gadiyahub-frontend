"use client";

import React, { useState, useEffect } from "react";
import {
  useGetState,
  useGetDistrict,
  useGetCity,
} from "@/redux/services/account";

import { useDispatch, useSelector } from "react-redux";
import {
  setStateLocation,
  setDistrictLocation,
  setCityLocation,
} from "@/redux/slices/locationSlice";

import { RxCross2 } from "react-icons/rx";
import { skipToken } from "@reduxjs/toolkit/query";
import { locationDetailApi } from "@/api-client/accoount";

type Props = {
  close: () => void;
};

const LocationModal = ({ close }: Props) => {
  const dispatch = useDispatch();

  // Redux values
  const { state, district, city } = useSelector((state: any) => state.location);

  // Local state
  const [stateId, setStateId] = useState<number>(0);
  const [districtId, setDistrictId] = useState<number>(0);
  const [cityId, setCityId] = useState<number>(0);

  const { data: stateData } = locationDetailApi.GetStates({});

  const { data: districtData } = locationDetailApi.GetDistricts(
    stateId ? { stateId } : skipToken,
  );

  const { data: cityData } = locationDetailApi.GetCities(
    districtId ? { districtId } : skipToken,
  );

  // Prefill selected location
  useEffect(() => {
    if (state?.id) setStateId(state.id);
    if (district?.id) setDistrictId(district.id);
    if (city?.id) setCityId(city.id);
  }, [state, district, city]);

  const handleSave = () => {
    const selectedState = stateData?.data?.find((s: any) => s.id === stateId);
    const selectedDistrict = districtData?.data?.find(
      (d: any) => d.id === districtId,
    );
    const selectedCity = cityData?.data?.find((c: any) => c.id === cityId);

    if (selectedState) dispatch(setStateLocation(selectedState));
    if (selectedDistrict) dispatch(setDistrictLocation(selectedDistrict));
    if (selectedCity) dispatch(setCityLocation(selectedCity));

    close();
  };
  const className =
    "w-full bg-white text-slate-700 text-[15px] border border-gray-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm mt-3";
  return (
    <div className="modal modal-open">
      <div className="bg-white  rounded-lg shadow-xl p-5 w-full max-w-lg border border-gray-300 relative">
        <h3 className="text-2xl font-extrabold text-primary mb-1">Select Your Location</h3>

        <p className="text-sm pb-2">
          Apna state, district aur city choose karke location select karein
          taaki aapko accurate vehicle prices milein aur nearest available
          vehicles dekh sakein.
        </p>

        {/* State */}
        <select
          className={className}
          value={stateId}
          onChange={(e) => {
            setStateId(Number(e.target.value));
            setDistrictId(0);
            setCityId(0);
          }}
        >
          <option value={0}>Select State</option>

          {stateData?.data?.map((state: any) => (
            <option key={state.id} value={state.id}>
              {state.name}
            </option>
          ))}
        </select>

        {/* District */}
        <select
          className={className}
          disabled={!stateId}
          value={districtId}
          onChange={(e) => {
            setDistrictId(Number(e.target.value));
            setCityId(0);
          }}
        >
          <option value={0}>Select District</option>

          {districtData?.data?.map((d: any) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* City */}
        <select
          className={className}
          disabled={!districtId}
          value={cityId}
          onChange={(e) => setCityId(Number(e.target.value))}
        >
          <option value={0}>Select City</option>

          {cityData?.data?.map((c: any) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="btn btn-primary w-full rounded-full mt-4"
        >
          Save Location
        </button>

        {/* Close Button */}
        <button onClick={close} className="absolute right-4 top-4">
          <RxCross2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default LocationModal;
