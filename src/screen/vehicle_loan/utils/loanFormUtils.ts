import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";

export const buildPayload = (values: any) => ({
  formDefinitionId: FORM_DEFINITION_IDS.EMI_CALCULATOR,
  submittedDataJson: JSON.stringify({
    name: values.fullName,
    email: values.email,
    address: values.address,
  }),
  phoneNumber: values.phone,
  description: "",
});

export const handleFormSubmitUtil = async (
  values: any,
  submitUserForm: any
): Promise<boolean> => {
  try {
    const response = await submitUserForm(buildPayload(values));

    if (response?.data?.succeeded) {
      showToast.success(
        response?.data?.message?.[0] || "Form submitted successfully"
      );
      return true;
    }
    showToast.error("Failed to submit form");
    return false;
  } catch {
    showToast.error("Something went wrong");
    return false;
  }
};
