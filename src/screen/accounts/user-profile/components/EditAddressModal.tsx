"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormField from "@/components/form/FormField";
import { Modal, ModalBody, ModalHeader } from "@/components/modal";
import { SubmitButton } from "@/components/ui/button";
import { rtkFormikMutation } from "@/shared/utils/requestHandler";
import { userApi, locationDetailApi } from "@/api-client/accoount";
import { skipToken } from "@reduxjs/toolkit/query";
import { UserAddress } from "@/api-client/accoount/user/types";

/* ================= VALIDATION ================= */

const addressValidationSchema = Yup.object({
  addressLine1: Yup.string()
    .transform((v) => (v ? v.trim() : ""))
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s,./-]+$/,
      "Address must contain letters. Only letters, numbers and , . / - are allowed"
    )
    .min(5, "Address Line 1 must be at least 5 characters")
    .max(200, "Address Line 1 is too long")
    .required("Address Line 1 is required"),

  addressLine2: Yup.string()
    .transform((v) => (v ? v.trim() : ""))
    .matches(/^(?=.*[a-zA-Z])[a-zA-Z0-9\s,./-]*$/, "Invalid address format")
    .max(200, "Address Line 2 is too long")
    .notRequired(),

  stateId: Yup.number().typeError("State is required").required(),
  districtId: Yup.number().typeError("District is required").required(),
  cityId: Yup.number().typeError("City is required").required(),

  pincode: Yup.string()
    .matches(/^[0-9]{6}$/, "Enter valid 6 digit pincode")
    .required("Pincode is required"),
});

/* ================= COMPONENT ================= */

const EditAddressModal = ({
  show,
  onClose,
  address,
}: {
  show: boolean;
  onClose: () => void;
  address?: UserAddress;
}) => {
  const [addUserAddress, { isLoading: addLoading }] = userApi.addUserAddress();
  const [updateUserAddress, { isLoading: updateLoading }] =
    userApi.updateUserAddress();

  const initialValues = {
    addressLine1: address?.addressLine1 ?? "",
    addressLine2: address?.addressLine2 ?? "",
    stateId: address?.location?.stateId ?? "",
    districtId: address?.location?.districtId ?? "",
    cityId: address?.location?.cityId ?? "",
    pincode: address?.pincode ?? "",
  };

  const handleSubmit = (values: typeof initialValues, formik: any) => {
    const payload = {
      ...(address?.id && { id: address.id }),
      ...values,
      isPrimary: true,
    };

    return rtkFormikMutation({
      mutation: address ? updateUserAddress : addUserAddress,
      arg: {
        params: { ...(address?.id && { id: address.id }) },
        body: payload,
      },
      formik,
      successMessage: address
        ? "Address updated successfully"
        : "Address added successfully",
      onSuccess: onClose,
    });
  };

  return (
    <Modal show={show} onHide={onClose}>
      <ModalHeader title={address ? "Edit Address" : "Add Address"} />
      <ModalBody>
        <Formik
          initialValues={initialValues}
          validationSchema={addressValidationSchema}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, isSubmitting }) => {
            const { data: stateRes, isLoading: stateLoading } =
              locationDetailApi.GetStates({});

            const { data: districtRes, isLoading: districtLoading } =
              locationDetailApi.GetDistricts(
                values.stateId ? { stateId: Number(values.stateId) } : skipToken
              );

            const { data: cityRes, isLoading: cityLoading } =
              locationDetailApi.GetCities(
                values.districtId
                  ? { districtId: Number(values.districtId) }
                  : skipToken
              );

            return (
              <Form className="space-y-4">
                <FormField
                  name="addressLine1"
                  label="Address Line 1"
                  required
                />
                <FormField name="addressLine2" label="Address Line 2" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField name="pincode" label="Pincode" required />

                  <FormField
                    as="select"
                    name="stateId"
                    label="State"
                    required
                    loading={stateLoading}
                    options={stateRes?.data?.map((s: any) => ({
                      value: s.id,
                      label: s.name,
                    }))}
                    onChange={(e, helpers) => {
                      helpers.setValue(e.target.value);
                      setFieldValue("districtId", "");
                      setFieldValue("cityId", "");
                    }}
                  />

                  <FormField
                    as="select"
                    name="districtId"
                    label="District"
                    required
                    disabled={!values.stateId}
                    loading={districtLoading}
                    options={districtRes?.data?.map((d: any) => ({
                      value: d.id,
                      label: d.name,
                    }))}
                    onChange={(e, helpers) => {
                      helpers.setValue(e.target.value);
                      setFieldValue("cityId", "");
                    }}
                  />

                  <FormField
                    as="select"
                    name="cityId"
                    label="City"
                    required
                    disabled={!values.districtId}
                    loading={cityLoading}
                    options={cityRes?.data?.map((c: any) => ({
                      value: c.id,
                      label: c.name,
                    }))}
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <SubmitButton
                    isSubmitting={isSubmitting || addLoading || updateLoading}
                    label={address ? "Update Address" : "Add Address"}
                  />
                </div>
              </Form>
            );
          }}
        </Formik>
      </ModalBody>
    </Modal>
  );
};

export default EditAddressModal;
