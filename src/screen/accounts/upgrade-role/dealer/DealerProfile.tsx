"use client";

import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormField from "@/components/form/FormField";
import { SectionCard } from "../../components/ui/SectionCard";
import { PageHeader } from "../../components/ui/PageHeader";
import { SubmitButton } from "@/components/ui/button";
import { MultiSelect } from "@/components/form";
import { dealerProfileApi } from "@/api-client/dealer";
import { rtkFormikMutation } from "@/shared/utils/requestHandler";
import { useRouter } from "next/navigation";
import { lookupsApi } from "@/api-client/used-vehicle";

/* =======================
   TYPES
======================= */
type VerificationPayload = {
  displayName: string;
  companyName: string;
  phone: string;
  email: string;
  gstNumber: string;
  panNumber: string;
  categoryIds: (string | number)[];
};

/* =======================
   CATEGORY MOCK
======================= */

/* =======================
   VALIDATION
======================= */
const validationSchema = Yup.object({
  displayName: Yup.string().optional(),
  companyName: Yup.string().required("Company name is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Enter valid 10 digit number"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  panNumber: Yup.string()
    .required("PAN is required")
    .matches(/[A-Z]{5}[0-9]{4}[A-Z]{1}/, "Invalid PAN format"),
  categoryIds: Yup.array()
    .min(1, "Select at least one category")
    .required("Category is required"),
});

/* =======================
   COMPONENT
======================= */
export default function RoleVerificationPage() {
  const router = useRouter();
  const [addDealerProfile, { isLoading }] = dealerProfileApi.addProfile();
  const { data: categoriesData, isLoading: isLoadingCategories } =
    lookupsApi.categories({});

  const initialValues: VerificationPayload = {
    displayName: "",
    companyName: "",
    phone: "",
    email: "",
    gstNumber: "",
    panNumber: "",
    categoryIds: [],
  };

  const handleSubmit = (values: VerificationPayload, formik: any) => {
    return rtkFormikMutation({
      mutation: addDealerProfile,
      arg: {
        body: values,
      },
      formik,
      successMessage: "Dealer account created successfully",
      onSuccess: () => {
        router.push("/account"); // 👉 ya dealer dashboard route
      },
    });
  };

  return (
    <>
      <PageHeader
        title="Dealer Verification"
        breadcrumbs={[{ label: "Dealer Verification" }]}
      />

      <SectionCard>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <FormField
                  name="displayName"
                  label="Display Name"
                  placeholder="Public brand / showroom name"
                />

                <FormField
                  name="companyName"
                  label="Company / Business Name"
                  placeholder="Registered business name"
                  required
                />

                <FormField
                  name="gstNumber"
                  label="GST Number (Optional)"
                  placeholder="15-character GST number"
                />

                <FormField
                  name="phone"
                  label="Phone Number"
                  placeholder="10-digit mobile number"
                  required
                />

                <FormField
                  name="email"
                  label="Email Address"
                  type="email"
                  placeholder="business@email.com"
                  required
                />

                <FormField
                  name="panNumber"
                  label="PAN Number"
                  placeholder="ABCDE1234F"
                  required
                />

                <MultiSelect
                  loading={isLoadingCategories}
                  name="categoryIds"
                  label="Vehicle Categories"
                  required
                  helperText="Select the vehicle categories your business operates in."
                  options={
                    categoriesData
                      ? categoriesData.data.map((cat) => ({
                          value: cat.id,
                          label: cat.name,
                        }))
                      : []
                  }
                  placeholder="Select vehicle categories"
                />
              </div>

              <div className="flex justify-end pt-3">
                <SubmitButton
                  label="Become a Dealer"
                  loadingLabel="Creating dealer account..."
                  isSubmitting={isSubmitting || isLoading}
                />
              </div>
            </Form>
          )}
        </Formik>
      </SectionCard>
    </>
  );
}
