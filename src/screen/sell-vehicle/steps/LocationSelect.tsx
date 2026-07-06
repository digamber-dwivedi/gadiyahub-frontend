"use client";

import React from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useDispatch, useSelector } from "react-redux";
import { updateFormFields, setStep } from "@/redux/slices/sellVehicleSlice";

import FormSelect from "../components/form/FormSelect";
import { locationDetailApi } from "@/api-client/accoount";
import PageHeading from "../components/ui/PageHeading";
import AppImage from "@/components/comman/AppImage";
import FormSectionWrapper from "../components/ui/FormSectionWrapper";
import { IoLocation } from "react-icons/io5";
import BottomNav from "../components/ui/BottomNav";

// ================= CONTENT =================
const contentData = {
  en: {
    heading: "Why Location Matters?",
    paragraph:
      "Your location helps us find better deals, offers, and service providers near you.",
    bullets: [
      "Enable local verification and pickup.",
      "Showcase your vehicle to buyers in nearby areas.",
      "Ensure smooth RTO and paperwork handling.",
    ],
  },
};

export default function LocationSelect() {
  const dispatch = useDispatch();
  const { formFields } = useSelector((state: any) => state.sellVehicle);

  // ✅ INITIAL STATE FROM REDUX
  const [homeStateId, setHomeStateId] = React.useState<number | "">(
    formFields.homeStateId ?? "",
  );

  const [districtId, setDistrictId] = React.useState<number | "">(
    formFields.districtId ?? "",
  );

  const [cityId, setCityId] = React.useState<number | "">(
    formFields.city?.id ?? "",
  );

  const t = contentData.en;

  // ================= API =================
  const { data: stateRes, isLoading: stateLoading } =
    locationDetailApi.GetStates({});

  const { data: districtRes, isLoading: districtLoading } =
    locationDetailApi.GetDistricts(
      homeStateId ? { stateId: Number(homeStateId) } : skipToken,
    );

  const { data: cityRes, isLoading: cityLoading } = locationDetailApi.GetCities(
    districtId ? { districtId: Number(districtId) } : skipToken,
  );

  // ================= AUTO SYNC FROM REDUX =================
  React.useEffect(() => {
    if (formFields.homeStateId) {
      setHomeStateId(formFields.homeStateId);
    }

    if (formFields.districtId) {
      setDistrictId(formFields.districtId);
    }

    if (formFields.city?.id) {
      setCityId(formFields.city.id);
    }
  }, [formFields]);

  // ================= AFTER API LOAD =================
  React.useEffect(() => {
    if (districtRes?.data && formFields.districtId) {
      setDistrictId(formFields.districtId);
    }
  }, [districtRes]);

  React.useEffect(() => {
    if (cityRes?.data && formFields.city?.id) {
      setCityId(formFields.city.id);
    }
  }, [cityRes]);

  // ================= HANDLERS =================
  const handleStateChange = (val: any) => {
    setHomeStateId(Number(val));
    setDistrictId("");
    setCityId("");

    dispatch(
      updateFormFields({
        homeStateId: Number(val),
        districtId: undefined,
        city: undefined,
      }),
    );
  };

  const handleDistrictChange = (val: any) => {
    setDistrictId(Number(val));
    setCityId("");

    dispatch(
      updateFormFields({
        districtId: Number(val),
        city: undefined,
      }),
    );
  };

  const handleCityChange = (val: any) => {
    setCityId(Number(val));

    const selectedCity = cityRes?.data?.find((c: any) => c.id === Number(val));

    if (selectedCity) {
      dispatch(
        updateFormFields({
          city: {
            id: selectedCity.id,
            name: selectedCity.name,
          },
          latitude: selectedCity.latitude,
          longitude: selectedCity.longitude,
        }),
      );
    }
  };

  const handleNext = () => {
    if (!homeStateId || !districtId || !cityId) {
      alert("Please select all fields");
      return;
    }

    dispatch(setStep(6));
  };

  // ================= UI =================
  return (
    <React.Fragment>
      <div className="grid grid-cols-1 min-h-[45vh] md:grid-cols-2 gap-6 mb-4">
        <div className="max-w-xl md:order-1 order-2">
          <PageHeading title={t.heading} subtitle={t.paragraph} />

          <ul className="list-disc sm:mt-5 mt-3 sm:pl-5 pl-4  sm:text-[15px] text-sm text-[#6C6354] space-y-1">
            {t.bullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className="h-[200px] mt-5 flex justify-center">
            <AppImage
              src="/assets/ic_sell/km_side_image.png"
              alt="location"
              fill
              className="object-contain"
              wrapperClassName="max-w-md w-full h-full"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <FormSectionWrapper className="md:order-2 order-1">
          <div className="space-y-4">
            <h2 className="sm:text-[24px] text-[21px] font-bold">
              Select Your Location
            </h2>

            {/* STATE */}
            <FormSelect
              size="md"
              label="Select State*"
              value={homeStateId}
              placeholder="State"
              isLoading={stateLoading}
              onChange={handleStateChange}
              options={
                stateRes?.data?.map((s: any) => ({
                  label: s.name,
                  value: s.id,
                })) ?? []
              }
              Icon={IoLocation}
            />

            {/* DISTRICT */}
            <FormSelect
              size="md"
              value={districtId}
              label="Select district*"
              placeholder="District"
              isLoading={districtLoading}
              disabled={!homeStateId}
              onChange={handleDistrictChange}
              options={
                districtRes?.data?.map((d: any) => ({
                  label: d.name,
                  value: d.id,
                })) ?? []
              }
            />

            {/* CITY */}
            <FormSelect
              size="md"
              value={cityId}
              label="Select City*"
              placeholder="City"
              isLoading={cityLoading}
              disabled={!districtId}
              onChange={handleCityChange}
              options={
                cityRes?.data?.map((c: any) => ({
                  label: c.name,
                  value: c.id,
                })) ?? []
              }
            />
          </div>
        </FormSectionWrapper>
      </div>

      <BottomNav onNext={handleNext} />
    </React.Fragment>
  );
}
