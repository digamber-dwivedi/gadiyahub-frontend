"use client";

import { Formik, Form } from "formik";
import FormField from "@/components/form/FormField";
import { Modal, ModalBody, ModalHeader } from "@/components/modal";
import { useGetGenderType } from "@/redux/services/account";
import { userApi } from "@/api-client/accoount";
import { rtkFormikMutation } from "@/shared/utils/requestHandler";
import { SubmitButton } from "@/components/ui/button";
import { formatDateForInput } from "@/shared/utils";
import { profileValidationSchema } from "../utils/validation";
import { useSelector } from "react-redux";

interface EditProfileModalProps {
  show: boolean;
  onClose: () => void;
  user?: any;
}

const EditProfileModal = ({ show, onClose, user }: EditProfileModalProps) => {
  const { data: genders } = useGetGenderType();
  const [updateUserDetail, { isLoading }] = userApi.updateUserDetail();
  const { user: userData } = useSelector((state: any) => state.auth);
  const userId = userData?.userId;
  const initialValues = {
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    dob: formatDateForInput(user?.dob),
    gender: user?.gender
      ? (genders?.find(
          (g: any) => g.name.toLowerCase() === user?.gender?.toLowerCase(),
        )?.id ?? 1)
      : 1,
  };

  const handleSubmit = (values: typeof initialValues, formik: any) => {
    return rtkFormikMutation({
      mutation: updateUserDetail,
      arg: {
        params: {
          userId,
        },
        body: values,
      },
      formik,
      successMessage: "Profile updated successfully",
      onSuccess: onClose,
    });
  };

  return (
    <Modal show={show} onHide={onClose}>
      <ModalHeader title="Edit Personal Information" />

      <ModalBody>
        <Formik
          initialValues={initialValues}
          validationSchema={profileValidationSchema}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField name="firstName" label="First Name" required />
                <FormField name="lastName" label="Last Name" required />

                <FormField
                  name="dob"
                  label="Date of Birth"
                  type="date"
                  helperText="Age should be between 18 and 80 years"
                  inputProps={{
                    min: new Date(
                      new Date().setFullYear(new Date().getFullYear() - 80),
                    )
                      .toISOString()
                      .split("T")[0],
                    max: new Date(
                      new Date().setFullYear(new Date().getFullYear() - 18),
                    )
                      .toISOString()
                      .split("T")[0],
                  }}
                />

                <FormField
                  name="gender"
                  label="Gender"
                  as="select"
                  options={
                    genders?.map((g: any) => ({
                      id: g.id,
                      name: g.name,
                    })) || []
                  }
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-outline btn-secondary"
                >
                  Cancel
                </button>

                <SubmitButton
                  isSubmitting={isSubmitting || isLoading}
                  label="Update"
                  loadingLabel="Updating..."
                />
              </div>
            </Form>
          )}
        </Formik>
      </ModalBody>
    </Modal>
  );
};

export default EditProfileModal;
