import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  useGetState,
  useLazyGetCity,
  useLazyGetDistrict,
  useLazyGetUserAddress,
} from "@/redux/services/account";
import { Formik, Form, FormikProps } from "formik";

import { addressProps, updateAddressProps } from "../../type";
import { useAddressForm } from "./hooks";
import { findByName, findNameById, mapAddressData } from "./utils";
import FormField from "@/components/form/FormField";
import CustomSelectField from "@/components/form/CustomSelectField";
import { addressSchema } from "@/shared/validations/validationSchema";

const AddressModal: React.FC<updateAddressProps> = ({
  onCloseModel,
  onClose,
  initialAddress,
}) => {
  const { data: stateData } = useGetState();
  const [triggerDistrict, { data: districtApiData }] = useLazyGetDistrict();
  const [triggerCity, { data: cityApiData }] = useLazyGetCity();
  const [triggerUserAddress, { data }] = useLazyGetUserAddress();

  const { handleSubmit, loading } = useAddressForm(cityApiData, onCloseModel);

  const [districtOptions, setDistrictOptions] = useState<any[]>([]);
  const [cityOptions, setCityOptions] = useState<any[]>([]);

  const formikRef = useRef<FormikProps<addressProps> | null>(null);

  // fetch address for edit
  useEffect(() => {
    if (initialAddress) triggerUserAddress({ id: initialAddress });
  }, [initialAddress, triggerUserAddress]);

  // update option lists from API responses
  useEffect(() => {
    setDistrictOptions(districtApiData?.data ?? []);
  }, [districtApiData]);

  useEffect(() => {
    setCityOptions(cityApiData?.data ?? []);
  }, [cityApiData]);

  const mapped = mapAddressData(data?.data);

  // deterministic empty initial values; we'll patch values for edit mode below
  const initialValues: addressProps = useMemo(
    () => ({
      id: mapped.id ?? 0,
      street: mapped.street ?? "",
      pincode: mapped.pincode ?? "",
      state: "",
      district: "",
      city: "",
    }),
    [mapped]
  );

  // If mapped.state exists and state options are ready -> set form state and fetch districts
  useEffect(() => {
    if (!mapped?.state || !stateData?.data?.length) return;
    const s = findByName(stateData.data, mapped.state);
    if (s?.id) {
      formikRef.current?.setFieldValue("state", String(s.id), false);
      triggerDistrict({ stateId: s.id });
    } else {
      formikRef.current?.setFieldValue("state", String(mapped.state), false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapped?.state, stateData]);

  // When district options load and mapped.district exists -> set district and fetch cities
  useEffect(() => {
    if (!mapped?.district || !districtOptions.length) return;
    const d = findByName(districtOptions, mapped.district);
    if (d?.id) {
      formikRef.current?.setFieldValue("district", String(d.id), false);
      triggerCity({ districtId: d.id });
    } else {
      formikRef.current?.setFieldValue(
        "district",
        String(mapped.district),
        false
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapped?.district, districtOptions]);

  // When city options load and mapped.city exists -> set city
  useEffect(() => {
    if (!mapped?.city || !cityOptions.length) return;
    const c = cityOptions.find(
      (ct: any) => String(ct.name).trim() === String(mapped.city).trim()
    );
    formikRef.current?.setFieldValue(
      "city",
      c?.id ? String(c.id) : String(mapped.city),
      false
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapped?.city, cityOptions]);

  return (
    <dialog className="modal modal-open z-[9999]">
      <div className="modal-box rounded-tl-4xl rounded-br-4xl rounded-lg max-w-sm p-4">
        <h3 className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3">
          {data?.data?.id ? "Edit Address" : "Add New Address"}
        </h3>

        <button
          type="button"
          className="absolute top-4 right-3 bg-transparent border-0 text-gray-500 hover:text-gray-700"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ✖
        </button>

        <Formik
          innerRef={(inst) => {
            formikRef.current = inst ?? null;
          }}
          enableReinitialize
          initialValues={initialValues}
          validationSchema={addressSchema}
          onSubmit={async (values, helpers) => {
            const stateName =
              findNameById(stateData?.data ?? [], values.state) ||
              (typeof values.state === "string" ? values.state : "");
            const districtName =
              findNameById(districtOptions ?? [], values.district) ||
              (typeof values.district === "string" ? values.district : "");
            const cityName =
              findNameById(cityOptions ?? [], values.city) ||
              (typeof values.city === "string" ? values.city : "");

            await handleSubmit({
              ...values,
              state: stateName,
              district: districtName,
              city: cityName,
            });
            helpers.setSubmitting(false);
          }}
        >
          {({ setFieldValue, isSubmitting }) => (
            <Form className="space-y-3">
              <FormField name="street" label="Street" />

              <CustomSelectField
                label="State"
                name="state"
                as="select"
                options={stateData?.data || []}
                valueKey="id"
                onChangeExtra={(v: any) => {
                  const val = v ? String(v) : "";
                  if (!val) {
                    setFieldValue("state", "", false);
                    setFieldValue("district", "", false);
                    setFieldValue("city", "", false);
                    setDistrictOptions([]);
                    setCityOptions([]);
                    return;
                  }
                  setFieldValue("state", val, false);
                  setFieldValue("district", "", false);
                  setFieldValue("city", "", false);
                  setCityOptions([]);
                  const s = stateData?.data?.find(
                    (s: any) => String(s.id) === val
                  );
                  if (s?.id) triggerDistrict({ stateId: s.id });
                }}
              />

              <CustomSelectField
                label="District"
                name="district"
                as="select"
                options={districtOptions}
                valueKey="id"
                onChangeExtra={(v: any) => {
                  const val = v ? String(v) : "";
                  if (!val) {
                    setFieldValue("district", "", false);
                    setFieldValue("city", "", false);
                    setCityOptions([]);
                    return;
                  }
                  setFieldValue("district", val, false);
                  setFieldValue("city", "", false);
                  setCityOptions([]);
                  const d = districtOptions.find(
                    (d: any) => String(d.id) === val
                  );
                  if (d?.id) triggerCity({ districtId: d.id });
                }}
              />

              <CustomSelectField
                label="City"
                name="city"
                as="select"
                options={cityOptions}
                valueKey="id"
                onChangeExtra={(v: any) =>
                  setFieldValue("city", v ? String(v) : "", false)
                }
              />

              <FormField name="pincode" label="Pincode" />

              <div className="modal-action mt-3 flex items-center gap-3">
                <button
                  type="submit"
                  className="btn btn-primary flex items-center gap-2 w-36 h-9 text-sm"
                  disabled={loading || isSubmitting}
                >
                  {loading || isSubmitting ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                    `${data?.data?.id ? "Update" : "Save"} Address`
                  )}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost h-9 text-sm"
                  onClick={onClose}
                >
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </dialog>
  );
};

export default AddressModal;
